import { View, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-native';
import * as yup from 'yup';
import FormikTextInput from './FormikTextInput';
import Button from './Button';
import Text from './Text';
import useCreateReview from '../hooks/useCreateReview';
import theme from '../theme';

const styles = StyleSheet.create({
  container: { backgroundColor: theme.colors.white, padding: 15 },
  error: { marginBottom: 10 },
});

const validationSchema = yup.object().shape({
  ownerName: yup.string().required('Repository owner name is required'),
  repositoryName: yup.string().required('Repository name is required'),
  rating: yup.number()
    .typeError('Rating must be a number')
    .min(0, 'Rating must be between 0 and 100')
    .max(100, 'Rating must be between 0 and 100')
    .required('Rating is required'),
  text: yup.string(),
});

export const CreateReviewContainer = ({ onSubmit, error }) => {
  const formik = useFormik({
    initialValues: { ownerName: '', repositoryName: '', rating: '', text: '' },
    validationSchema,
    onSubmit,
  });

  return (
    <View style={styles.container}>
      {error ? <Text color="error" style={styles.error}>{error}</Text> : null}
      <FormikTextInput formik={formik} name="ownerName" placeholder="Repository owner name" autoCapitalize="none" />
      <FormikTextInput formik={formik} name="repositoryName" placeholder="Repository name" autoCapitalize="none" />
      <FormikTextInput formik={formik} name="rating" placeholder="Rating between 0 and 100" keyboardType="numeric" />
      <FormikTextInput formik={formik} name="text" placeholder="Review" multiline />
      <Button title="Create a review" onPress={formik.handleSubmit} />
    </View>
  );
};

const CreateReview = () => {
  const [createReview, result] = useCreateReview();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      const review = await createReview(values);
      navigate(`/repositories/${review.repositoryId}`);
    } catch (e) {
      console.log(e);
    }
  };

  return <CreateReviewContainer onSubmit={onSubmit} error={result.error?.message} />;
};

export default CreateReview;
