import { View, Image, StyleSheet } from 'react-native';
import * as Linking from 'expo-linking';
import Text from './Text';
import Button from './Button';
import formatCount from '../utils/formatCount';
import theme from '../theme';

const styles = StyleSheet.create({
  container: { backgroundColor: theme.colors.white, padding: 15 },
  top: { flexDirection: 'row' },
  avatar: { width: 50, height: 50, borderRadius: 4, marginRight: 15 },
  info: { flexShrink: 1, alignItems: 'flex-start' },
  gap: { marginBottom: 6 },
  language: {
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 4,
    overflow: 'hidden',
  },
  stats: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 15 },
  stat: { alignItems: 'center' },
  button: { marginTop: 15 },
});

const Stat = ({ label, value }) => (
  <View style={styles.stat}>
    <Text fontWeight="bold" style={styles.gap}>{formatCount(value)}</Text>
    <Text color="textSecondary">{label}</Text>
  </View>
);

const RepositoryItem = ({ item, showGitHubButton }) => (
  <View testID="repositoryItem" style={styles.container}>
    <View style={styles.top}>
      <Image style={styles.avatar} source={{ uri: item.ownerAvatarUrl }} />
      <View style={styles.info}>
        <Text fontWeight="bold" fontSize="subheading" style={styles.gap}>{item.fullName}</Text>
        <Text color="textSecondary" style={styles.gap}>{item.description}</Text>
        {item.language && <Text color="white" style={styles.language}>{item.language}</Text>}
      </View>
    </View>
    <View style={styles.stats}>
      <Stat label="Stars" value={item.stargazersCount} />
      <Stat label="Forks" value={item.forksCount} />
      <Stat label="Reviews" value={item.reviewCount} />
      <Stat label="Rating" value={item.ratingAverage} />
    </View>
    {showGitHubButton && (
      <Button style={styles.button} title="Open in GitHub" onPress={() => Linking.openURL(item.url)} />
    )}
  </View>
);

export default RepositoryItem;
