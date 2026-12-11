export class AccountAlreadyExistsError extends Error {
  constructor() {
    super('Account already exists');
    this.name = 'AccountAlreadyExistsError';
  }
}

export class AccountUserNotFoundError extends Error {
  constructor() {
    super('Account owner not found');
    this.name = 'AccountUserNotFoundError';
  }
}
