import { writeFile } from "node:fs/promises";

export async function speak(text) {
  const res = await fetch("https://api.fish.audio/v1/tts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.FISH_API_KEY}`,
      "Content-Type": "application/json",
      model: "s2-pro",
    },
    body: JSON.stringify({
      text,
      reference_id: "82d13948027e4be69892dd3d0104e681",
      format: "mp3",
    }),
  });
  await writeFile("jarvis.mp3", Buffer.from(await res.arrayBuffer()));
}
