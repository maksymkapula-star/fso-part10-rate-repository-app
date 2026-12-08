import { Pressable, StyleSheet } from 'react-native';
import { Link } from 'react-router-native';
import Text from './Text';

const styles = StyleSheet.create({
  tab: { paddingHorizontal: 16, paddingVertical: 20 },
});

const AppBarTab = ({ children, to, onPress }) => {
  const content = <Text color="white" fontWeight="bold" fontSize="subheading">{children}</Text>;
  if (to) {
    return <Link to={to} style={styles.tab}>{content}</Link>;
  }
  return <Pressable style={styles.tab} onPress={onPress}>{content}</Pressable>;
};

export default AppBarTab;
