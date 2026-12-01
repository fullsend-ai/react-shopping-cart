import styled from 'styled-components';

/*
 * Full-width strip above the Header. The horizontal padding matches the
 * 80px GithubCorner, which is absolutely positioned at the top-left of the
 * page, so the corner never covers the banner text.
 */
export const Container = styled.div`
  width: 100%;
  padding: 8px 80px;
  box-sizing: border-box;
  background-color: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.primary};
  text-align: center;
`;

export const Text = styled.p`
  margin: 0;
  font-weight: bold;
`;
