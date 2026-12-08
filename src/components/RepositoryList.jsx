import { useState } from 'react';
import { FlatList, Pressable, View, StyleSheet } from 'react-native';
import { useNavigate } from 'react-router-native';
import { Picker } from '@react-native-picker/picker';
import { useDebounce } from 'use-debounce';
import RepositoryItem from './RepositoryItem';
import ItemSeparator from './ItemSeparator';
import TextInput from './TextInput';
import useRepositories from '../hooks/useRepositories';
import theme from '../theme';

const styles = StyleSheet.create({
  header: { padding: 15 },
  search: { backgroundColor: theme.colors.white, marginBottom: 10 },
});

export const ORDER_OPTIONS = {
  latest: { label: 'Latest repositories', orderBy: 'CREATED_AT', orderDirection: 'DESC' },
  highest: { label: 'Highest rated repositories', orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' },
  lowest: { label: 'Lowest rated repositories', orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' },
};

const RepositoryListHeader = ({ order, setOrder, searchKeyword, setSearchKeyword }) => (
  <View style={styles.header}>
    <TextInput
      style={styles.search}
      placeholder="Search"
      value={searchKeyword}
      onChangeText={setSearchKeyword}
    />
    <Picker selectedValue={order} onValueChange={setOrder}>
      {Object.entries(ORDER_OPTIONS).map(([value, { label }]) => (
        <Picker.Item key={value} label={label} value={value} />
      ))}
    </Picker>
  </View>
);

export const RepositoryListContainer = ({ repositories, onPressItem, onEndReach, header }) => {
  const repositoryNodes = repositories ? repositories.edges.map((edge) => edge.node) : [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable onPress={() => onPressItem?.(item.id)}>
          <RepositoryItem item={item} />
        </Pressable>
      )}
      ListHeaderComponent={header}
      onEndReached={onEndReach}
      onEndReachedThreshold={0.5}
    />
  );
};

const RepositoryList = () => {
  const [order, setOrder] = useState('latest');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedKeyword] = useDebounce(searchKeyword, 500);
  const navigate = useNavigate();
  const { orderBy, orderDirection } = ORDER_OPTIONS[order];

  const { repositories, fetchMore } = useRepositories({
    orderBy,
    orderDirection,
    searchKeyword: debouncedKeyword,
    first: 8,
  });

  return (
    <RepositoryListContainer
      repositories={repositories}
      onPressItem={(id) => navigate(`/repositories/${id}`)}
      onEndReach={fetchMore}
      header={
        <RepositoryListHeader
          order={order}
          setOrder={setOrder}
          searchKeyword={searchKeyword}
          setSearchKeyword={setSearchKeyword}
        />
      }
    />
  );
};

export default RepositoryList;
