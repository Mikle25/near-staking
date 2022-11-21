import { Checkbox, OptionValue } from '@lidofinance/lido-ui';
import { CustomSelectProps } from './types';
import { Select, SelectWrapper, Option } from './FormStyles';

const SelectCustom: CustomSelectProps = ({
  validators,
  setValidator,
  setChecked,
  isChecked,
  // validator,
}) => {
  const handleChange = (value: OptionValue) => {
    // const a = validators.find((e) => e.account_id === value);

    setValidator(String(value));
  };
  // const [choosedElem, setChoosedElem] = useState('');
  // const [openMenu, setOpenMenu] = useState(false);

  return (
    <SelectWrapper>
      <Select
        label="Validator select"
        onChange={handleChange}
        disabled={isChecked}
      >
        {validators.map((e) => (
          <Option value={e.account_id} key={e.account_id}>
            {e.account_id}
          </Option>
        ))}
      </Select>

      {/*<Select>*/}
      {/*  <SelectorField onClick={() => setOpenMenu(true)}>*/}
      {/*    {choosedElem}*/}
      {/*  </SelectorField>*/}
      {/*  <SelectMenu>*/}
      {/*    {validators.map((e) => (*/}
      {/*      <div*/}
      {/*        onClick={() => setChoosedElem(e.account_id)}*/}
      {/*        key={e.account_id}*/}
      {/*        style={{ display: 'flex', justifyContent: 'space-between' }}*/}
      {/*      >*/}
      {/*        <span>{e.account_id}</span>*/}
      {/*        <span>{e.investment_staked_balance}</span>*/}
      {/*      </div>*/}
      {/*    ))}*/}
      {/*  </SelectMenu>*/}
      {/*</Select>*/}

      <Checkbox onChange={() => setChecked(!isChecked)} />
    </SelectWrapper>
  );
};

export default SelectCustom;
