import styled from 'styled-components';
import {
  Option as OptionLd,
  Select as SelectLd,
  Box,
  Input as StyleInput,
  Modal as StyleModal,
} from '@lidofinance/lido-ui';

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

const InfoPanel = styled(Box)`
  padding: 20px;
  border-radius: 10px;
  background-color: #fffae0;
  color: #273852;
`;

const SelectWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;

  margin-bottom: ${({ theme }) => theme.spaceMap.md}px;
`;

const Select = styled(SelectLd)`
  width: 100%;
  & input {
    text-transform: capitalize;
  }
`;

const Option = styled(OptionLd)`
  text-transform: capitalize;
`;

const Modal = styled(StyleModal)`
  & div {
    height: 100%;
  }
`;

const ModalContent = styled.div<{
  justifyContent?: 'center' | 'space-between';
}>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: ${({ justifyContent }) => justifyContent ?? 'space-between'};
  gap: 10px;
  height: 220px;
`;

const ModalContentBlock = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const ModalRespStatus = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
`;

const FieldAmount = styled.div`
  display: flex;
  gap: 10px;
  padding: 10px 5px;
  border-radius: ${({ theme }) => theme.borderRadiuses[3]}px;
  background: rgba(255, 255, 255, 0.15);
  box-shadow: 0 0 20px rgba(35, 122, 255, 0.7);
`;

const Input = styled(StyleInput)`
  & span {
    z-index: 100;
  }
`;

export {
  Header,
  InputWrapper,
  FormWrapper,
  InfoPanel,
  Option,
  Select,
  SelectWrapper,
  ModalContent,
  ModalContentBlock,
  ModalRespStatus,
  FieldAmount,
  Input,
  Modal,
};
