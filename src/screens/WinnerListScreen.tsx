import React, {useEffect, useState} from 'react';
import {View, FlatList, StyleSheet} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Searchbar,
  ActivityIndicator,
  Chip,
  Text,
} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import {RootState, AppDispatch} from '../store';
import {fetchWinners} from '../store/slices/winnersSlice';
import {fetchPrizes} from '../store/slices/prizesSlice';

interface WinnerWithPrize {
  id: number;
  prize_id: number;
  employee_info: string;
  registered_at: string;
  prize_name: string;
}

export default function WinnerListScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const {winners, loading} = useSelector((state: RootState) => state.winners);
  const {prizes} = useSelector((state: RootState) => state.prizes);

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    dispatch(fetchWinners());
    dispatch(fetchPrizes());
  }, [dispatch]);

  const winnersWithPrizes: WinnerWithPrize[] = winners.map(winner => {
    const prize = prizes.find(p => p.id === winner.prize_id);
    return {
      ...winner,
      prize_name: prize?.name || '未知獎品',
    };
  });

  const filteredWinners = winnersWithPrizes.filter(winner =>
    winner.employee_info.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Group winners by prize
  const winnersByPrize = filteredWinners.reduce((acc, winner) => {
    if (!acc[winner.prize_name]) {
      acc[winner.prize_name] = [];
    }
    acc[winner.prize_name].push(winner);
    return acc;
  }, {} as Record<string, WinnerWithPrize[]>);

  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderWinner = ({item}: {item: WinnerWithPrize}) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.cardHeader}>
          <View style={styles.winnerInfo}>
            <Title style={styles.employeeInfo}>{item.employee_info}</Title>
            <Paragraph style={styles.dateTime}>
              登記時間: {formatDateTime(item.registered_at)}
            </Paragraph>
          </View>
          <Chip mode="outlined" style={styles.chip}>
            {item.prize_name}
          </Chip>
        </View>
      </Card.Content>
    </Card>
  );

  if (loading && winners.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (winners.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>尚無得獎人員</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="搜尋員工編號或姓名"
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>
          總得獎人數: {filteredWinners.length}
        </Text>
        <Text style={styles.statsText}>
          獎品種類: {Object.keys(winnersByPrize).length}
        </Text>
      </View>

      <FlatList
        data={filteredWinners}
        renderItem={renderWinner}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
      />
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
  },
  statsText: {
    fontSize: 14,
    fontWeight: '600',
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
    alignItems: 'center',
  },
  winnerInfo: {
    flex: 1,
    marginRight: 12,
  },
  employeeInfo: {
    fontSize: 18,
    marginBottom: 4,
  },
  dateTime: {
    fontSize: 12,
    color: '#666',
  },
  chip: {
    alignSelf: 'flex-start',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});
