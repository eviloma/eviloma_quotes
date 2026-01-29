import type { Bot } from "grammy";
import env from "./env";

export const isStickerPackExist = async (bot: Bot) => {
  try {
    const stickerPack = await bot.api.getStickerSet(env.STICKER_PACK_NAME);
    return !!stickerPack.name;
  } catch {
    return false;
  }
};

// Конвертує emoji в код-поінт
export function getIconCode(emoji: string): string {
  return [...emoji]
    .map(char => char.codePointAt(0)?.toString(16))
    .filter(Boolean)
    .join("-");
}

// Завантажує SVG з Twemoji CDN
export async function loadEmoji(code: string): Promise<string> {
  const response = await fetch(`https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/${code}.svg`);
  return await response.text();
}
