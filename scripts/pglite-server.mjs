// Serveur PostgreSQL local (PGlite) pour le développement / la prévisualisation.
// Expose un vrai PostgreSQL sur 127.0.0.1:5432 via le protocole wire PG,
// pour que `pg` / Drizzle puissent s'y connecter normalement.
// Données persistées dans ./.pglite-data (voir .gitignore).
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

const db = await PGlite.create({ dataDir: "./.pglite-data" });

const server = new PGLiteSocketServer({
  db,
  port: 5432,
  host: "127.0.0.1",
  maxConnections: 20,
});

await server.start();
console.log("PGlite PostgreSQL en écoute sur 127.0.0.1:5432 (base: postgres, user: postgres)");

process.on("SIGINT", async () => {
  await server.stop();
  await db.close();
  console.log("PGlite arrêté proprement.");
  process.exit(0);
});
process.on("SIGTERM", async () => {
  await server.stop();
  await db.close();
  process.exit(0);
});
