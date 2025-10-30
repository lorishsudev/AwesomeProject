import React, {useState, useEffect} from 'react';
import {View, FlatList, StyleSheet, Alert} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  FAB,
  Portal,
  Dialog,
  TextInput,
  IconButton,
  Searchbar,
  ActivityIndicator,
} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import {RootState, AppDispatch} from '../store';
import {
  fetchPrizes,
  addPrize,
  modifyPrize,
  removePrize,
} from '../store/slices/prizesSlice';
import {fetchWinners} from '../store/slices/winnersSlice';
import {Prize} from '../store/types';

export default function PrizeManagementScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const {prizes, loading} = useSelector((state: RootState) => state.prizes);
  const {winners} = useSelector((state: RootState) => state.winners);

  const [dialogVisible, setDialogVisible] = useState(false);
  const [editingPrize, setEditingPrize] = useState<Prize | null>(null);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [notes, setNotes] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    dispatch(fetchPrizes());
    dispatch(fetchWinners());
  }, [dispatch]);

  const openDialog = (prize?: Prize) => {
    if (prize) {
      setEditingPrize(prize);
      setName(prize.name);
      setQuantity(prize.total_quantity.toString());
      setNotes(prize.notes || '');
    } else {
      setEditingPrize(null);
      setName('');
      setQuantity('');
      setNotes('');
    }
    setDialogVisible(true);
  };

  const closeDialog = () => {
    setDialogVisible(false);
    setEditingPrize(null);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('錯誤', '請輸入獎品名稱');
      return;
    }
    if (!quantity.trim() || parseInt(quantity, 10) <= 0) {
      Alert.alert('錯誤', '請輸入有效的總數');
      return;
    }

    try {
      if (editingPrize) {
        await dispatch(
          modifyPrize({
            id: editingPrize.id,
            name,
            totalQuantity: parseInt(quantity, 10),
            notes,
          }),
        ).unwrap();
      } else {
        await dispatch(
          addPrize({
            name,
            totalQuantity: parseInt(quantity, 10),
            notes,
          }),
        ).unwrap();
      }
      closeDialog();
      dispatch(fetchWinners()); // Refresh winners to sync
    } catch (error: any) {
      Alert.alert('錯誤', error.message || '操作失敗');
    }
  };

  const handleDelete = (prize: Prize) => {
    const winnerCount = winners.filter(w => w.prize_id === prize.id).length;

    Alert.alert(
      '確認刪除',
      winnerCount > 0
        ? `此獎品有 ${winnerCount} 位得獎人員，刪除後將一併移除相關登記。確定要刪除嗎？`
        : `確定要刪除「${prize.name}」嗎？`,
      [
        {text: '取消', style: 'cancel'},
        {
          text: '刪除',
          style: 'destructive',
          onPress: async () => {
            try {
              await dispatch(removePrize(prize.id)).unwrap();
              dispatch(fetchWinners()); // Refresh winners to sync
            } catch (error: any) {
              Alert.alert('錯誤', error.message || '刪除失敗');
            }
          },
        },
      ],
    );
  };

  const getWinnerCount = (prizeId: number) => {
    return winners.filter(w => w.prize_id === prizeId).length;
  };

  const filteredPrizes = prizes.filter(prize =>
    prize.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const renderPrize = ({item}: {item: Prize}) => {
    const winnerCount = getWinnerCount(item.id);
    const remaining = item.total_quantity - winnerCount;

    return (
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.cardHeader}>
            <View style={styles.cardTitle}>
              <Title>{item.name}</Title>
              <Paragraph>
                總數: {item.total_quantity} | 已登記: {winnerCount} | 剩餘:{' '}
                {remaining}
              </Paragraph>
              {item.notes ? (
                <Paragraph style={styles.notes}>備註: {item.notes}</Paragraph>
              ) : null}
            </View>
            <View style={styles.cardActions}>
              <IconButton
                icon="pencil"
                size={20}
                onPress={() => openDialog(item)}
              />
              <IconButton
                icon="delete"
                size={20}
                onPress={() => handleDelete(item)}
              />
            </View>
          </View>
        </Card.Content>
      </Card>
    );
  };

  if (loading && prizes.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="搜尋獎品"
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      <FlatList
        data={filteredPrizes}
        renderItem={renderPrize}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
      />

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => openDialog()}
        label="新增獎品"
      />

      <Portal>
        <Dialog visible={dialogVisible} onDismiss={closeDialog}>
          <Dialog.Title>
            {editingPrize ? '修改獎品' : '新增獎品'}
          </Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="獎品名稱"
              value={name}
              onChangeText={setName}
              style={styles.input}
              mode="outlined"
            />
            <TextInput
              label="總數"
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="numeric"
              style={styles.input}
              mode="outlined"
            />
            <TextInput
              label="備註"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
              style={styles.input}
              mode="outlined"
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={closeDialog}>取消</Button>
            <Button onPress={handleSave}>儲存</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchbar: {
    margin: 16,
    marginBottom: 8,
  },
  list: {
    padding: 16,
    paddingTop: 8,
  },
  card: {
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardTitle: {
    flex: 1,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notes: {
    marginTop: 4,
    fontSize: 12,
    color: '#666',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
  input: {
    marginBottom: 12,
  },
});
