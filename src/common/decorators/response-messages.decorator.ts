import { SetMetadata } from '@nestjs/common';

export const RESPONSE_MESSAGES_KEY = 'response_messages';

export const ResponseMessages = (...messages: string[]) =>
  SetMetadata(RESPONSE_MESSAGES_KEY, messages);
