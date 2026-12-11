import { registerAs } from '@nestjs/config';

import { DatabaseProvider } from './enums/database-provider.enum';

export default registerAs('database', () => ({
  provider:
    (process.env.DATABASE_PROVIDER as DatabaseProvider) ??
    DatabaseProvider.POSTGRES,

  url: process.env.DATABASE_URL!,
}));
