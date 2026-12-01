import { screen } from '@testing-library/react';

import { renderWithThemeProvider } from 'utils/test/test-utils';

import TestingBanner from '.';

describe('[components] - TestingBanner', () => {
  const setup = () => {
    return renderWithThemeProvider(<TestingBanner />);
  };

  test('should render correctly', () => {
    const view = setup();
    expect(view).toMatchSnapshot();
  });

  test('should render the exact testing banner text', () => {
    setup();
    expect(
      screen.getByText('testing - recording a demo', { exact: true })
    ).toBeInTheDocument();
  });
});
