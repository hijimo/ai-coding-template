import React from 'react';
import { SexDesc } from '@/enums';
import type { ClientEnumRadioGroupProps } from './ClientEnumSelect';
import ClientEnumRadioGroup from './ClientEnumSelect';

type SexEnumRadioProps = Omit<ClientEnumRadioGroupProps, 'data'>;

const SexEnumRadio: React.FC<SexEnumRadioProps> = (props) => {
  return <ClientEnumRadioGroup {...props} data={SexDesc} />;
};

export default React.memo(SexEnumRadio);
