import { TextInput as NativeTextInput, StyleSheet } from 'react-native';
import theme from '../theme';

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: theme.colors.textSecondary,
    borderRadius: 4,
    padding: 12,
    fontFamily: theme.fonts.main,
  },
  error: { borderColor: theme.colors.error },
});

const TextInput = ({ style, error, ...props }) => (
  <NativeTextInput style={[styles.input, error && styles.error, style]} {...props} />
);

export default TextInput;
