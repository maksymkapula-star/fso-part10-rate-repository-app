import { Alert, FlatList, Platform, View, StyleSheet } from 'react-native';
import { useNavigate } from 'react-router-native';
import ReviewItem from './ReviewItem';
import ItemSeparator from './ItemSeparator';
import Button from './Button';
import useCurrentUser from '../hooks/useCurrentUser';
import useDeleteReview from '../hooks/useDeleteReview';
import theme from '../theme';

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    backgroundColor: theme.colors.white,
    paddingHorizontal: 15,
    paddingBottom: 15,
    gap: 15,
  },
  action: { flex: 1 },
});

const confirmDelete = (onConfirm) => {
  const title = 'Delete review';
  const message = 'Are you sure you want to delete this review?';
  // Alert.alert does nothing in the web preview, so fall back to the browser dialog there
  if (Platform.OS === 'web') {
    if (window.confirm(message)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', onPress: onConfirm },
  ]);
};

const MyReviews = () => {
  const { currentUser, refetch } = useCurrentUser({ includeReviews: true });
  const deleteReview = useDeleteReview();
  const navigate = useNavigate();

  const reviews = currentUser?.reviews ? currentUser.reviews.edges.map((edge) => edge.node) : [];

  return (
    <FlatList
      data={reviews}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => (
        <ReviewItem review={item} title={item.repository.fullName}>
          <View style={styles.actions}>
            <Button
              style={styles.action}
              title="View repository"
              onPress={() => navigate(`/repositories/${item.repositoryId}`)}
            />
            <Button
              style={styles.action}
              danger
              title="Delete review"
              onPress={() => confirmDelete(async () => {
                await deleteReview(item.id);
                refetch();
              })}
            />
          </View>
        </ReviewItem>
      )}
    />
  );
};

export default MyReviews;
