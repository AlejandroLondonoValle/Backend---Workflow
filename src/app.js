import express from "express";
import morgan from "morgan";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import config from "./config.js";
import taskRoutes from "./routes/task.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import cors from "cors";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Gestor de Tareas",
      version: "1.0.0",
      description:
        "API REST académica para gestionar tareas y categorías con Node.js, Express y MySQL."
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
        description: "Servidor local"
      },
      {
        url: "https://backend-workflow-one.vercel.app",
        description: "Servidor producción"
      }
    ]
  },
  apis: ["./src/routes/*.js", "./dist/routes/*.js"]
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

const app = express();

app.set("port", config.port);


const allowedOrigins = [
  "http://localhost:5173",
  "https://frontedworkflow.netlify.app"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("No permitido por CORS"));
    }
  },
  credentials: true
}));

app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "API Gestor de Tareas activa"
  });
});

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/tasks", taskRoutes);
app.use("/api/categories", categoryRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "Ruta no encontrada"
  });
});

export default app;
