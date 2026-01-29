import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import { TextBubble, type TextBubbleProps } from "../components/TextBubble";
import { getIconCode, loadEmoji } from "./utils";

export async function generatePNG(props: TextBubbleProps): Promise<Buffer> {
  if (props.message.length > 215) {
    throw new Error("Розмір цитати перевищує 215 символів");
  }

  // Генеруємо SVG
  const svg = await satori(<TextBubble {...props} />, {
    width: 512,
    fonts: [
      {
        name: "sans-serif",
        data: await fetch("https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Me5WZLCzYlKw.ttf").then(res =>
          res.arrayBuffer(),
        ),
        weight: 400,
        style: "normal",
      },
    ],
    loadAdditionalAsset: async (code: string, segment: string) => {
      if (code === "emoji") {
        // Повертаємо SVG emoji як data URI
        return `data:image/svg+xml;base64,${btoa(await loadEmoji(getIconCode(segment)))}`;
      }
      return code;
    },
  });

  // Конвертуємо у PNG
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  return pngData.asPng();
}
