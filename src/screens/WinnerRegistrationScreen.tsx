import React, {useState, useEffect} from 'react';
import {View, FlatList, StyleSheet, Alert} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  TextInput,
  Menu,
  Text,
} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import {RootState, AppDispatch} from '../store';
import {fetchPrizes} from '../store/slices/prizesSlice';
import {registerWinner, fetchWinners} from '../store/slices/winnersSlice';
import {Prize} from '../store/types';

export default function WinnerRegistrationScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const {prizes} = useSelector((state: RootState) => state.prizes);
  const {winners, loading} = useSelector((state: RootState) => state.winners);

  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedPrize, setSelectedPrize] = useState<Prize | null>(null);
  const [employeeInfo, setEmployeeInfo] = useState('');

  useEffect(() => {
    dispatch(fetchPrizes());
    dispatch(fetchWinners());
  }, [dispatch]);

  const selectPrize = (prize: Prize) => {
    setSelectedPrize(prize);
    setMenuVisible(false);
  };

  const registerWinnerDirectly = async () => {
    if (!selectedPrize) {
      Alert.alert('錯誤', '請先選擇獎品');
      return;
    }

    if (!employeeInfo.trim()) {
      Alert.alert('錯誤', '請輸入員工編號/姓名');
      return;
    }

    const trimmedInfo = employeeInfo.trim();

    // Check for duplicate winner
    const isDuplicate = winners.some(
      w =>
        w.prize_id === selectedPrize.id &&
        w.employee_info.toLowerCase() === trimmedInfo.toLowerCase(),
    );

    if (isDuplicate) {
      Alert.alert(
        '重複登記',
        `「${trimmedInfo}」已經登記過「${selectedPrize.name}」獎品了！\n\n請確認是否為不同人員。`,
        [
          {text: '取消', style: 'cancel'},
          {
            text: '仍要登記',
            style: 'destructive',
            onPress: () => performRegistration(selectedPrize.id, trimmedInfo),
          },
        ],
      );
      return;
    }

    // Check remaining quantity
    const registeredCount = winners.filter(
      w => w.prize_id === selectedPrize.id,
    ).length;
    const remaining = selectedPrize.total_quantity - registeredCount;

    if (remaining <= 0) {
      Alert.alert('錯誤', '此獎品已達登記上限');
      return;
    }

    await performRegistration(selectedPrize.id, trimmedInfo);
  };

  const performRegistration = async (prizeId: number, empInfo: string) => {
    try {
      await dispatch(
        registerWinner({
          prizeId,
          employeeInfo: empInfo,
        }),
      ).unwrap();

      Alert.alert('成功', `已成功登記得獎人員：${empInfo}`);
      setEmployeeInfo('');
      dispatch(fetchWinners()); // Refresh winners list
      dispatch(fetchPrizes()); // Refresh prizes to update counts
    } catch (err: any) {
      Alert.alert('錯誤', err || '登記失敗');
    }
  };

  const getRegisteredCount = () => {
    if (!selectedPrize) return 0;
    return winners.filter(w => w.prize_id === selectedPrize.id).length;
  };

  const getRemaining = () => {
    if (!selectedPrize) return 0;
    const registeredCount = getRegisteredCount();
    return selectedPrize.total_quantity - registeredCount;
  };

  // Get recently registered winners for selected prize
  const getRecentWinners = () => {
    if (!selectedPrize) return [];
    return winners
      .filter(w => w.prize_id === selectedPrize.id)
      .slice(0, 5); // Show last 5 registrations
  };

  const renderRecentWinner = ({item}: {item: any}) => (
    <Card style={styles.recentCard}>
      <Card.Content style={styles.recentCardContent}>
        <Text style={styles.recentWinnerText}>{item.employee_info}</Text>
        <Text style={styles.recentTimeText}>
          {new Date(item.registered_at).toLocaleTimeString('zh-TW', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Card style={styles.selectionCard}>
        <Card.Content>
          <Title>選擇獎品</Title>
          <Menu
            visible={menuVisible}
            onDismiss={() => setMenuVisible(false)}
            anchor={
              <Button
                mode="outlined"
                onPress={() => setMenuVisible(true)}
                icon="chevron-down"
                style={styles.dropdownButton}>
                {selectedPrize ? selectedPrize.name : '請選擇獎品'}
              </Button>
            }>
            {prizes.map(prize => {
              const registeredCount = winners.filter(
                w => w.prize_id === prize.id,
              ).length;
              const remaining = prize.total_quantity - registeredCount;
              return (
                <Menu.Item
                  key={prize.id}
                  onPress={() => selectPrize(prize)}
                  title={`${prize.name} (剩餘: ${remaining})`}
                  disabled={remaining <= 0}
                />
              );
            })}
          </Menu>

          {selectedPrize && (
            <View style={styles.prizeInfo}>
              <Paragraph>
                總數: {selectedPrize.total_quantity} | 已登記:{' '}
                {getRegisteredCount()} | 剩餘: {getRemaining()}
              </Paragraph>
            </View>
          )}
        </Card.Content>
      </Card>

      <Card style={styles.inputCard}>
        <Card.Content>
          <Title>登記得獎人員</Title>
          <TextInput
            label="員工編號/員工姓名"
            value={employeeInfo}
            onChangeText={setEmployeeInfo}
            mode="outlined"
            style={styles.input}
            placeholder="例如: E001/王小明"
            disabled={!selectedPrize || getRemaining() <= 0}
            onSubmitEditing={registerWinnerDirectly}
            returnKeyType="done"
          />
          <Button
            mode="contained"
            onPress={registerWinnerDirectly}
            disabled={!selectedPrize || getRemaining() <= 0 || loading}
            style={styles.addButton}
            loading={loading}>
            {loading ? '登記中...' : '確認登記'}
          </Button>
        </Card.Content>
      </Card>

      {selectedPrize && getRecentWinners().length > 0 && (
        <View style={styles.recentListContainer}>
          <Title style={styles.recentListTitle}>
            最近登記記錄 ({getRecentWinners().length})
          </Title>
          <FlatList
            data={getRecentWinners()}
            renderItem={renderRecentWinner}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={styles.recentList}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  selectionCard: {
    marginBottom: 16,
  },
  dropdownButton: {
    marginTop: 8,
  },
  prizeInfo: {
    marginTop: 12,
  },
  inputCard: {
    marginBottom: 16,
  },
  input: {
    marginTop: 8,
    marginBottom: 12,
  },
  addButton: {
    marginTop: 8,
  },
  recentListContainer: {
    flex: 1,
    marginTop: 8,
  },
  recentListTitle: {
    fontSize: 18,
    marginBottom: 8,
  },
  recentList: {
    paddingBottom: 16,
  },
  recentCard: {
    marginBottom: 8,
    backgroundColor: '#f0f0f0',
  },
  recentCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  recentWinnerText: {
    fontSize: 14,
    fontWeight: '500',
  },
  recentTimeText: {
    fontSize: 12,
    color: '#666',
  },
});
