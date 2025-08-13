import Fastify from "fastify";
import { Routes } from "./routes/Routes.route.js";

const fastify = Fastify({
    logger: true,
});

fastify
    .register(Routes.userRouter, { prefix: "/user" })
    .register(Routes.addresRouter, { prefix: "/address" })
    .register(Routes.phoneRouter, { prefix: "/phone" });

const start = async () => {
    try {
        await fastify.listen({ port: 3000 });
        console.log("server running on port", 3000);
    } catch (error) {
        fastify.log.error(error);
        process.exit(1);
    }
};

await start();
