
import express, { type Request, type Response, type Application, } from "express";

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { ApolloServerPluginUsageReporting } from '@apollo/server/plugin/usageReporting';
import { ApolloServerPluginSchemaReporting } from '@apollo/server/plugin/schemaReporting';
import { ApolloServerPluginLandingPageLocalDefault } from "@apollo/server/plugin/landingPage/default";


import { resolvers }  from "@routes/resolvers";
import { typeDefs } from "@routes/typeDefs";
import cors from "cors";

import dotenv from "dotenv";
dotenv.config({quiet:true});

const app = express();
app.use(cors());
app.use(express.json());

const servidor = new ApolloServer({ 
    typeDefs, 
    resolvers,
    introspection: true,
    plugins: [ApolloServerPluginLandingPageLocalDefault({ embed: true })]
});

let apolloStarted = false;
let apolloStartPromise = servidor.start().then(() => { apolloStarted = true; });

app.use("/graphql", async (req, res, next) => {
    if (!apolloStarted) await apolloStartPromise;
    expressMiddleware(servidor, {
        context: async ({ req }) => ({ token: req.headers.authorization })
    })(req as any, res as any, next);
});

app.get("/", (_req, res) => {
    res.send("API DE LEAGUE OF LEGENDS - OK (VERCEL)");
});

const PORT = process.env.PORT || 4000;
if (process.env.NODE_ENV !== 'production' && process.env.VERCEL_ENV === undefined) {
    app.listen(PORT, () => {
        console.log(`🚀 Servidor levantado  en  http://localhost:${PORT}/graphql`);
    });
}

export default app;