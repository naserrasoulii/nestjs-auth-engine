import { registerDecorator } from 'class-validator';
import type { ValidationOptions } from 'class-validator';

import { PASSWORD_POLICY } from '@common/constants/password-policy.constant';
import { isValidPassword } from '@common/utils/password-policy.util';

export function IsValidPassword(
  validationOptions: ValidationOptions = {},
): PropertyDecorator {
  return (object: object, propertyName: string | symbol): void => {
    registerDecorator({
      name: 'isValidPassword',
      target: object.constructor,
      propertyName: String(propertyName),
      options: validationOptions,

      validator: {
        validate(value: unknown): boolean {
          return isValidPassword(value);
        },

        defaultMessage(): string {
          return (
            `Password must contain between ` +
            `${PASSWORD_POLICY.MIN_LENGTH} and ` +
            `${PASSWORD_POLICY.MAX_LENGTH} characters ` +
            `and must not contain only whitespace`
          );
        },
      },
    });
  };
}
