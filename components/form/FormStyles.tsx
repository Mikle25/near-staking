import styled from 'styled-components';
import { Input } from '@lidofinance/lido-ui';

const FormWrapper = styled.div`
  margin-bottom: 24px;
`;

const Header = styled.h3`
  margin-bottom: 10px;
  font-size: 18px;
  font-weight: 400;
`;

const InputWrapper = styled.div`
  margin-bottom: ${({ theme }) => theme.spaceMap.md}px;
`;

const CustomInput = styled(Input)`
  z-index: 10;
`;

export { Header, InputWrapper, CustomInput, FormWrapper };
