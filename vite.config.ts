import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";

function certificateUploadPlugin(): Plugin {
  const jsonPath = path.resolve(__dirname, "./src/data/achievementImages.json");

  const readManifest = (): Record<string, string[]> => {
    try {
      return JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
    } catch {
      return {};
    }
  };

  const writeManifest = (data: Record<string, string[]>) => {
    fs.mkdirSync(path.dirname(jsonPath), { recursive: true });
    fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2) + "\n", "utf-8");
  };

  return {
    name: "certificate-upload-dev-api",
    configureServer(server) {
      server.middlewares.use("/__upload-achievement-image", (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end("Method Not Allowed");
          return;
        }
        const chunks: Buffer[] = [];
        req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
        req.on("end", () => {
          try {
            const body = JSON.parse(Buffer.concat(chunks).toString("utf-8"));
            const achievementId = String(body.achievementId || "").replace(
              /[^a-zA-Z0-9_-]/g,
              ""
            );
            const rawName = String(body.fileName || "image.jpg");
            const safeName = rawName.replace(/[^a-zA-Z0-9._-]/g, "_");
            const dataUrl = String(body.dataUrl || "");
            const match = dataUrl.match(/^data:image\/[a-zA-Z0-9+.-]+;base64,(.+)$/);

            if (!achievementId || !match) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: "Invalid image payload" }));
              return;
            }

            const dir = path.resolve(
              __dirname,
              "./public/certificates",
              achievementId
            );
            fs.mkdirSync(dir, { recursive: true });
            const outFileName = `${Date.now()}-${safeName}`;
            const outPath = path.join(dir, outFileName);
            fs.writeFileSync(outPath, Buffer.from(match[1], "base64"));

            const publicUrl = `/certificates/${achievementId}/${outFileName}`;
            const manifest = readManifest();
            const existing = manifest[achievementId] ?? [];
            manifest[achievementId] = [...existing, publicUrl];
            writeManifest(manifest);

            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ url: publicUrl, manifest }));
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: String(err) }));
          }
        });
      });

      server.middlewares.use("/__clear-achievement-images", (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end("Method Not Allowed");
          return;
        }
        const chunks: Buffer[] = [];
        req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
        req.on("end", () => {
          try {
            const body = JSON.parse(Buffer.concat(chunks).toString("utf-8"));
            const achievementId = String(body.achievementId || "").replace(
              /[^a-zA-Z0-9_-]/g,
              ""
            );
            const manifest = readManifest();
            delete manifest[achievementId];
            writeManifest(manifest);

            const dir = path.resolve(
              __dirname,
              "./public/certificates",
              achievementId
            );
            if (fs.existsSync(dir)) {
              fs.rmSync(dir, { recursive: true, force: true });
            }

            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ manifest }));
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: String(err) }));
          }
        });
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), certificateUploadPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
