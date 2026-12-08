import { View, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-native';
import * as yup from 'yup';
import FormikTextInput from './FormikTextInput';
import Button from './Button';
import Text from './Text';
import useSignIn from '../hooks/useSignIn';
import theme from '../theme';

const styles = StyleSheet.create({
  container: { backgroundColor: theme.colors.white, padding: 15 },
  error: { marginBottom: 10 },
});

const validationSchema = yup.object().shape({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
});

export const SignInContainer = ({ onSubmit, error }) => {
  const formik = useFormik({
    initialValues: { username: '', password: '' },
    validationSchema,
    onSubmit,
  });

  return (
    <View style={styles.container}>
      {error ? <Text color="error" style={styles.error}>{error}</Text> : null}
      <FormikTextInput formik={formik} name="username" placeholder="Username" autoCapitalize="none" />
      <FormikTextInput formik={formik} name="password" placeholder="Password" secureTextEntry />
      <Button title="Sign in" onPress={formik.handleSubmit} />
    </View>
  );
};

const SignIn = () => {
  const [signIn, result] = useSignIn();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    const { username, password } = values;
    try {
      await signIn({ username, password });
      navigate('/');
    } catch (e) {
      console.log(e);
    }
  };

  return <SignInContainer onSubmit={onSubmit} error={result.error?.message} />;
};

export default SignIn;
