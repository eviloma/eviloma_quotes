import type { Bot, CommandContext, Context } from "grammy";
import { InputFile, type InputSticker } from "grammy/types";
import env from "../libs/env";
import { generatePNG } from "../libs/image-generator";
import { isStickerPackExist } from "../libs/utils";

export default async function createSticker(bot: Bot, ctx: CommandContext<Context>) {
  try {
    if (ctx.chat.id !== env.GROUP_ID) return;

    const reply = ctx.message?.reply_to_message;
    if (!reply) {
      return ctx.reply("Потрібно відповісти на повідомлення", { reply_to_message_id: ctx.message?.message_id });
    }

    if (!reply.from) {
      return ctx.reply("Не вдалося визначити автора повідомлення", { reply_to_message_id: ctx.message?.message_id });
    }

    if (!reply.text) {
      return ctx.reply("Потрібно відповісти на текстове повідомлення", {
        reply_to_message_id: ctx.message?.message_id,
      });
    }

    const authorPhotos = await ctx.api.getUserProfilePhotos(reply.from.id);
    const authorAvatarID = authorPhotos.photos.at(0)?.at(0)?.file_id ?? null;
    const authorAvatarFile = authorAvatarID ? await ctx.api.getFile(authorAvatarID) : null;
    const authorAvatarFileURL = authorAvatarFile
      ? `https://api.telegram.org/file/bot${Bun.env.BOT_TOKEN}/${authorAvatarFile.file_path}`
      : null;

    const pngBuffer = await generatePNG({
      username: reply.from.first_name,
      message: reply.text,
      avatar: authorAvatarFileURL,
    });

    const sticker: InputSticker = {
      emoji_list: ["😏"],
      format: "static",
      sticker: new InputFile(pngBuffer),
    };

    const existsStickerPack = await isStickerPackExist(bot);

    if (!existsStickerPack) {
      await bot.api.createNewStickerSet(env.AUTHOR_ID, env.STICKER_PACK_NAME, env.STICKER_PACK_NAME, [sticker]);
    } else {
      await bot.api.addStickerToSet(env.AUTHOR_ID, env.STICKER_PACK_NAME, sticker);
    }

    await ctx.reply("Стікер створено", { reply_to_message_id: ctx.message?.message_id });
  } catch (e) {
    await ctx.reply("Помилка при створенні стікера", { reply_to_message_id: ctx.message?.message_id });
    console.error(e);
  }
}
