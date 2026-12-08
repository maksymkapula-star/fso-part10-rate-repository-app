import { View, StyleSheet } from 'react-native';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: { flexDirection: 'row', backgroundColor: theme.colors.white, padding: 15 },
  rating: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  content: { flexShrink: 1 },
  gap: { marginBottom: 6 },
});

const formatDate = (iso) => {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
};

const ReviewItem = ({ review, title, children }) => (
  <View testID="reviewItem">
    <View style={styles.container}>
      <View style={styles.rating}>
        <Text color="primary" fontWeight="bold" fontSize="subheading">{review.rating}</Text>
      </View>
      <View style={styles.content}>
        <Text fontWeight="bold" style={styles.gap}>{title}</Text>
        <Text color="textSecondary" style={styles.gap}>{formatDate(review.createdAt)}</Text>
        {review.text ? <Text>{review.text}</Text> : null}
      </View>
    </View>
    {children}
  </View>
);

export default ReviewItem;
