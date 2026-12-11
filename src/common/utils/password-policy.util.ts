import { PASSWORD_POLICY } from '@common/constants/password-policy.constant';

export function isValidPassword(value: unknown): value is string {
  if (typeof value !== 'string') {
    return false;
  }

  const length = Array.from(value).length;

  return (
    length >= PASSWORD_POLICY.MIN_LENGTH &&
    length <= PASSWORD_POLICY.MAX_LENGTH &&
    /\S/u.test(value)
  );
}
