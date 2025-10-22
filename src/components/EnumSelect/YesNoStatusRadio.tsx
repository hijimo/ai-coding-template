import React from 'react';
import { BooleanDesc } from '@/enums';
import type { ClientEnumRadioGroupProps } from './ClientEnumSelect';
import ClientEnumRadioGroup from './ClientEnumSelect';

type YesNoStatusRadioProps = Omit<ClientEnumRadioGroupProps, 'data'>;

const YesNoStatusRadio: React.FC<YesNoStatusRadioProps> = (props) => {
  return <ClientEnumRadioGroup {...props} data={BooleanDesc} />;
};

export default React.memo(YesNoStatusRadio);
