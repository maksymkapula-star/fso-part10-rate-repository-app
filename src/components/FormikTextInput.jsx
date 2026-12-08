import { StyleSheet, View } from 'react-native';
import TextInput from './TextInput';
import Text from './Text';

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  errorText: { marginTop: 4 },
});

const FormikTextInput = ({ formik, name, ...props }) => {
  const showError = formik.touched[name] && formik.errors[name];
  return (
    <View style={styles.container}>
      <TextInput
        value={formik.values[name]}
        onChangeText={formik.handleChange(name)}
        onBlur={formik.handleBlur(name)}
        error={showError}
        {...props}
      />
      {showError && <Text color="error" style={styles.errorText}>{formik.errors[name]}</Text>}
    </View>
  );
};

export default FormikTextInput;
