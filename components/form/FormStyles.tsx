import styled from 'styled-components';
import { Box, Input } from '@lidofinance/lido-ui';

const FormWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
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

const InfoPanel = styled(Box)`
  padding: 20px;
  border-radius: 10px;
  background-color: #fffae0;
  color: #273852;
`;

export { Header, InputWrapper, CustomInput, FormWrapper, InfoPanel };
