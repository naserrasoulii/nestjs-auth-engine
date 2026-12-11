import { Transform } from 'class-transformer';

import { trimString } from '@common/utils/normalization.util';

export function Trim(): PropertyDecorator {
  return Transform(
    ({ value }: { value: unknown }) =>
      typeof value === 'string' ? trimString(value) : value,
    { toClassOnly: true },
  );
}
