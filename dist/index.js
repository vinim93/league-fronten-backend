import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { resolvers } from "./routes/resolvers.js";
import { typeDefs } from "./routes/typeDefs.js";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config({ quiet: true });
const app = express();
console.log(process.env.URLAPI);
const PORT = process.env.PORT || 4000;
const IniciarServer = async () => {
    const servidor = new ApolloServer({ typeDefs, resolvers });
    await servidor.start();
    app.use("/graphql", cors(), express.json(), expressMiddleware(servidor, {
        context: async ({ req }) => ({ token: req.headers.authorization })
    }));
    app.get("/", (_req, res) => {
        res.send("HELLO WORD");
    });
    app.listen(PORT, () => {
        console.log(`🚀 Servidor levantado  en  http://localhost:${PORT}/graphql`);
    });
};
IniciarServer();
//# sourceMappingURL=index.js.map