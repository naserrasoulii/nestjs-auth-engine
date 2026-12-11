import { Transform } from 'class-transformer';

import { normalizeEmail } from '@common/utils/normalization.util';

export function NormalizeEmail(): PropertyDecorator {
  return Transform(
    ({ value }: { value: unknown }) =>
      typeof value === 'string' ? normalizeEmail(value) : value,
    { toClassOnly: true },
  );
}
