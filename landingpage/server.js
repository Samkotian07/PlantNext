import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";

export function attachContact(server) {
  let save;
  server.middlewares.use("/api/contact", async (req, res) => {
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
        if (body.length > 12000) return end(413);
      }
      const { name, contact, organization, role, notes } = JSON.parse(body);
      if (
        ![name, contact, organization].every(
          (v) => typeof v === "string" && v.trim() && v.length <= 150,
        ) ||
        typeof notes !== "string" ||
        notes.length > 1500 ||
        !["investor", "partner", "stakeholder", "trader", "grower"].includes(
          role,
        ) ||
        !/^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?\d{8,15})$/.test(contact)
      )
        return end(400);
      if (!save) {
        mkdirSync("../private-data", { recursive: true });
        const db = new DatabaseSync("../private-data/plantnext.sqlite");
        db.exec(
          "CREATE TABLE IF NOT EXISTS inquiries(name TEXT,contact TEXT,organization TEXT,role TEXT,notes TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP)",
        );
        save = db.prepare(
          "INSERT INTO inquiries(name,contact,organization,role,notes) VALUES(?,?,?,?,?)",
        );
        server.httpServer?.once("close", () => db.close());
      }
      save.run(name, contact, organization, role, notes);
      end(204);
    } catch (error) {
      end(error instanceof SyntaxError ? 400 : 500);
    }
  });
}
