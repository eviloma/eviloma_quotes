import { cleanEnv, num, str } from "envalid";

const env = cleanEnv(Bun.env, {
  BOT_TOKEN: str(),
  DATABASE_URL: str(),
  AUTHOR_ID: num(),
  GROUP_ID: num(),
  STICKER_PACK_NAME: str(),
  CHANCE: num({ default: 3 }),
});

export default env;
