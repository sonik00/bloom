async function start() {
  if (process.env.DATABASE_URL) {
    await require("./init_db_supabase").initialize();
  } else {
    require("./init_db");
  }
  require("./server");
}

start().catch(error => {
  console.error("Не удалось запустить Bloom:", error);
  process.exitCode = 1;
});
