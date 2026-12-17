// Создаёт схему и демонстрационные данные в Supabase, затем настраивает хранилище аудио.
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { db } = require("./db");

const supabaseUrl = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const bucket = process.env.SUPABASE_STORAGE_BUCKET || "bloom-audio";

async function ensureAudioBucket() {
  if (!supabaseUrl || !serviceKey) {
    throw new Error("Добавь SUPABASE_URL и SUPABASE_SERVICE_ROLE_KEY в Render, чтобы музыка хранилась постоянно.");
  }
  const headers = { apikey: serviceKey, Authorization: "Bearer " + serviceKey, "Content-Type": "application/json" };
  const existing = await fetch(supabaseUrl + "/storage/v1/bucket/" + bucket, { headers });
  if (existing.ok) return;
  if (existing.status !== 404) throw new Error("Storage не ответил при проверке хранилища (" + existing.status + ").");

  const created = await fetch(supabaseUrl + "/storage/v1/bucket", {
    method: "POST",
    headers,
    body: JSON.stringify({
      id: bucket,
      name: bucket,
      public: true,
      file_size_limit: 30 * 1024 * 1024,
      allowed_mime_types: ["audio/mpeg", "audio/mp4", "audio/wav", "audio/ogg", "audio/webm"],
    }),
  });
  if (!created.ok && created.status !== 409) {
    const detail = await created.text();
    throw new Error("Не удалось создать музыкальное хранилище: " + created.status + " " + detail);
  }
}

async function initialize() {
  if (!process.env.DATABASE_URL) throw new Error("Для Supabase укажи DATABASE_URL в настройках Render.");
  await db.exec(fs.readFileSync(path.join(__dirname, "schema.postgres.sql"), "utf8"));
  await db.exec(fs.readFileSync(path.join(__dirname, "seed.postgres.sql"), "utf8"));

  const validAnswer = createHash("sha256").update("старый киномеханик").digest("hex");
  await db.prepare("UPDATE monthly_mysteries SET answer_hash = ? WHERE answer_hash IN (?, ?)").run(validAnswer, "demo_answer_hash", "demo_answer_hash_dec");
  await ensureAudioBucket();
  console.log("Supabase: схема Bloom и стартовые данные готовы.");
}

module.exports = { initialize };
