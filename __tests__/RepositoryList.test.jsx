import { render, screen, within } from '@testing-library/react-native';
import { RepositoryListContainer } from '../src/components/RepositoryList';

describe('RepositoryList', () => {
  describe('RepositoryListContainer', () => {
    it('renders repository information correctly', async () => {
      const repositories = {
        totalCount: 8,
        pageInfo: {
          hasNextPage: true,
          endCursor: 'WyJhc3luYy1saWJyYXJ5LnJlYWN0LWFzeW5jIiwxNTg4NjU2NzUwMDc2XQ==',
          startCursor: 'WyJqYXJlZHBhbG1lci5mb3JtaWsiLDE1ODg2NjAzNTAwNzZd',
        },
        edges: [
          {
            node: {
              id: 'jaredpalmer.formik',
              fullName: 'jaredpalmer/formik',
              description: 'Build forms in React, without the tears',
              language: 'TypeScript',
              forksCount: 1619,
              stargazersCount: 21856,
              ratingAverage: 88,
              reviewCount: 3,
              ownerAvatarUrl: 'https://avatars2.githubusercontent.com/u/4060187?v=4',
            },
            cursor: 'WyJqYXJlZHBhbG1lci5mb3JtaWsiLDE1ODg2NjAzNTAwNzZd',
          },
          {
            node: {
              id: 'async-library.react-async',
              fullName: 'async-library/react-async',
              description: 'Flexible promise-based React data loader',
              language: 'JavaScript',
              forksCount: 69,
              stargazersCount: 1760,
              ratingAverage: 72,
              reviewCount: 3,
              ownerAvatarUrl: 'https://avatars1.githubusercontent.com/u/54310907?v=4',
            },
            cursor: 'WyJhc3luYy1saWJyYXJ5LnJlYWN0LWFzeW5jIiwxNTg4NjU2NzUwMDc2XQ==',
          },
        ],
      };

      await render(<RepositoryListContainer repositories={repositories} />);

      const [first, second] = screen.getAllByTestId('repositoryItem');

      expect(first).toHaveTextContent('jaredpalmer/formik', { exact: false });
      expect(first).toHaveTextContent('Build forms in React, without the tears', { exact: false });
      expect(first).toHaveTextContent('TypeScript', { exact: false });
      expect(within(first).getByText('1.6k')).toBeDefined();
      expect(within(first).getByText('21.9k')).toBeDefined();
      expect(within(first).getByText('88')).toBeDefined();
      expect(within(first).getByText('3')).toBeDefined();

      expect(second).toHaveTextContent('async-library/react-async', { exact: false });
      expect(second).toHaveTextContent('Flexible promise-based React data loader', { exact: false });
      expect(second).toHaveTextContent('JavaScript', { exact: false });
      expect(within(second).getByText('69')).toBeDefined();
      expect(within(second).getByText('1.8k')).toBeDefined();
      expect(within(second).getByText('72')).toBeDefined();
      expect(within(second).getByText('3')).toBeDefined();
    });
  });
});
