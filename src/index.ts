import { Bot } from "grammy";
import createSticker from "./commands/create-sticker";
import removeSticker from "./commands/remove-sticker";
import env from "./libs/env";

const bot = new Bot(env.BOT_TOKEN);

if (env.CHANCE > 100) {
  throw new Error("CHANCE не може бути більше 100");
}

if (env.CHANCE < 0) {
  throw new Error("CHANCE не може бути менше 1");
}

bot.command("q", async ctx => await createSticker(bot, ctx));
bot.command("qr", async ctx => await removeSticker(bot, ctx));
bot.command("qd", async ctx => await removeSticker(bot, ctx));

bot.on("message:text", async ctx => {
  try {
    if (ctx.chat.id !== env.GROUP_ID) return;

    const random = Math.floor(Math.random() * 100);
    if (random < env.CHANCE) {
      const stickers = await ctx.api.getStickerSet(env.STICKER_PACK_NAME);

      if (!stickers.stickers.length) return;

      const randomSticker = stickers.stickers[Math.floor(Math.random() * stickers.stickers.length)];
      if (!randomSticker) return;

      await ctx.replyWithSticker(randomSticker.file_id);
    }
  } catch (e) {
    console.error(e);
  }
});

bot.start();
