export class UserAlreadyExistsError extends Error {
  constructor() {
    super('A user with this email already exists');
    this.name = 'UserAlreadyExistsError';
  }
}

export class UserNotFoundError extends Error {
  constructor() {
    super('User not found');
    this.name = 'UserNotFoundError';
  }
}
