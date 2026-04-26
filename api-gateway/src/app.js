/*
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "api-gateway", status: "running" });
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
*/
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const gatewayRoutes = require("./routes/gatewayRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    service: "api-gateway",
    status: "running"
  });
});

app.use("/api", gatewayRoutes);

app.listen(process.env.PORT, () => {
  console.log(`🚀 API Gateway running on port ${process.env.PORT}`);
});