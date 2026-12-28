import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";

export function attachWaitlist(server) {
  let save;
  server.middlewares.use("/api/waitlist", async (req, res) => {
    const end = (status) => {
      res.writeHead(status);
      res.end();
    };
    if (
      req.method !== "POST" ||
      !req.headers["content-type"]?.startsWith("application/json")
    )
      return end(400);
    try {
      let body = "";
      req.setEncoding("utf8");
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 4096) return end(413);
      }
      const { name, contact, district, role } = JSON.parse(body);
      if (
        ![name, contact, district].every(
          (v) => typeof v === "string" && v.trim() && v.length <= 150,
        ) ||
        !["farmer", "provider", "partner"].includes(role) ||
        !/^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?\d{8,15})$/.test(contact)
      )
        return end(400);
      if (!save) {
        mkdirSync("../private-data", { recursive: true });
        const db = new DatabaseSync("../private-data/plantnext.sqlite");
        db.exec(
          "CREATE TABLE IF NOT EXISTS waitlist(name TEXT,contact TEXT,district TEXT,role TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP, UNIQUE(contact,role))",
        );
        save = db.prepare(
          "INSERT OR IGNORE INTO waitlist(name,contact,district,role) VALUES(?,?,?,?)",
        );
        server.httpServer?.once("close", () => db.close());
      }
      save.run(name, contact, district, role);
      end(204);
    } catch (error) {
      end(error instanceof SyntaxError ? 400 : 500);
    }
  });
}
