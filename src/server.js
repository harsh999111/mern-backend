import { connectDB } from "./config/db.js";
import { createApp } from "./app.js";

const PORT = Number(process.env.PORT) || 3000;

try {
  const app = createApp();
  await connectDB();
  const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(
        `Port ${PORT} is already in use. Stop the other process or set PORT in backend/.env to a free port (and update frontend/vite.config.js proxy target to match).`
      );
    } else {
      console.error(err);
    }
    process.exit(1);
  });
} catch (err) {
  console.error("Failed to start:", err.message);
  process.exit(1);
}
