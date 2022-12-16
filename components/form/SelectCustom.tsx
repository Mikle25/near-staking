import { Checkbox, OptionValue } from '@lidofinance/lido-ui';
import { CustomSelectProps } from './types';
import { Select, SelectWrapper, Option } from './FormStyles';

const SelectCustom: CustomSelectProps = ({
  validators,
  setValidator,
  setChecked,
  isChecked,
}) => {
  const handleChange = (value: OptionValue) => {
    const checkValidator = validators.find((e) => e.accountId === value);

    if (checkValidator) {
      setValidator(checkValidator);
    } else {
      setValidator({
        accountId: '',
        balance: '0',
      });
    }
  };

  return (
    <SelectWrapper>
      <Select
        label="Validator select"
        onChange={handleChange}
        disabled={!isChecked}
      >
        {validators.map((e) => (
          <Option value={e.accountId} key={e.accountId}>
            {e.accountId}
          </Option>
        ))}
      </Select>

      <Checkbox onChange={() => setChecked(!isChecked)} />
    </SelectWrapper>
  );
};

export default SelectCustom;
