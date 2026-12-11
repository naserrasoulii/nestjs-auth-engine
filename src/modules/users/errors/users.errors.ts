export class UserAlreadyExistsError extends Error {
  constructor() {
    super('User exists');
    this.name = 'UserAlreadyExistsError';
  }
}

export class UserNotFoundError extends Error {
  constructor() {
    super('User not found');
    this.name = 'UserNotFoundError';
  }
}

export class EmailVerificationNotAllowedError extends Error {
  constructor() {
    super('Email verification is not allowed');
    this.name = 'EmailVerificationNotAllowedError';
  }
}
