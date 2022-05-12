import styled from 'styled-components';

import { TokenIconComponent } from './types';

const StyledIcon = styled.img`
  width: 24px;
  height: 24px;
`;

export const TokenIcon: TokenIconComponent = ({ icon, alt = '' }) => (
  <StyledIcon src={icon} alt={alt} />
);
