import app from "./src/app.js";
import { config } from "./src/config/config.js";

app.listen(config.PORT, () => {
  console.log(`Backend running on http://localhost:${config.PORT}`);
});
