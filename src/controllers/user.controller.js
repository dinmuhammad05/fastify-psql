import user from "../services/users.service.js";

class UserController {
    async create(request, reply) {
        const data = await user.create(request.body);
        return reply.code(201).send({
            statusCode: 201,
            message: "succes",
            data,
        });
    }

    async getAll(request, reply) {
        const data = await user.getAll();
        return reply.code(200).send({
            statusCode: 200,
            message: "succes",
            data,
        });
    }

    async getById(request, reply) {
        const data = await user.getById(request.params.id);
        if (!data) {
            return reply.code(404).send({
                error: {
                    message: "user not found",
                },
            });
        }

        return reply.code(200).send({
            statusCode: 200,
            data,
        });
    }

    async update(request, reply) {
        const data = await user.update(request.params.id, ctx.request.body);
        if (!data) {
            return reply.code(404).send({
                error: {
                    message: "user not found",
                },
            });
        }
        return reply.code(200).send({
            statusCode: 200,
            data,
        });
    }

    async delete(request, reply) {
        const deletedUser = await user.delete(request.params.id);
        if (!deletedUser) {
            return reply.code(404).send({
                error: {
                    message: "user not found",
                },
            });
        }
        return reply.code(200).send({
            statusCode: 200,
            data,
        });
    }
}

export default new UserController();
