import type { Bot, CommandContext, Context } from "grammy";
import env from "../libs/env";

export default async function removeSticker(bot: Bot, ctx: CommandContext<Context>) {
  try {
    if (ctx.chat.id !== env.GROUP_ID) return;

    const reply = ctx.message?.reply_to_message;
    if (!reply) {
      return ctx.reply("Потрібно відповісти на повідомлення", { reply_to_message_id: ctx.message?.message_id });
    }

    if (!reply.sticker) {
      return ctx.reply("Потрібно відповісти на стікер", { reply_to_message_id: ctx.message?.message_id });
    }

    if (reply.sticker.set_name !== env.STICKER_PACK_NAME) {
      return ctx.reply("Потрібно відповісти на стікер створений ботом", {
        reply_to_message_id: ctx.message?.message_id,
      });
    }

    await bot.api.deleteStickerFromSet(reply.sticker.file_id);
    await ctx.reply("Стікер видалено", { reply_to_message_id: ctx.message?.message_id });
  } catch (e) {
    await ctx.reply("Помилка при видаленні стікера", { reply_to_message_id: ctx.message?.message_id });
    console.error(e);
  }
}
