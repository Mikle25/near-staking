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
    const a = validators.find((e) => e.accountId === value);

    if (a) {
      setValidator(a);
    } else {
      setValidator({
        accountId: '',
        balance: '0',
      });
    }

    // setValidator(String(value));
  };
  // const [choosedElem, setChoosedElem] = useState('');
  // const [openMenu, setOpenMenu] = useState(false);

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
