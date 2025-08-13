import phone from "../services/phone.service.js";

class PhoneController {
    async create(request, reply) {
        const data = await phone.create(ctx.request.body);
        return reply.code(201).send({
            statusCode: 201,
            message: "succes",
            data,
        });
    }

    async getAll(request, reply) {
        const data = await phone.getAll();
        return reply.code(200).send({
            statusCode: 200,
            message: "succes",
            data,
        });
    }

    async getByPhone(request, reply) {
        const data = await phone.getByPhone(ctx.request.body);
        if (!data) {
            return reply.code(404).send({
                error: {
                    message: "user not found",
                },
            });
        }

        return reply.code(200).send({
            statusCode: 200,
            message: "succes",
            data,
        });
    }

    async update(request, reply) {
        const data = await phone.update(ctx.params.id, ctx.request.body);
        if (!data) {
            return reply.code(404).send({
                error: {
                    message: "user not found",
                },
            });
        }
        return reply.code(200).send({
            statusCode: 200,
            message: "succes",
            data,
        });
    }

    async delete(request, reply) {
        const data = await phone.delete(ctx.params.id);
        if (!data) {
            return reply.code(404).send({
                error: {
                    message: "user not found",
                },
            });
        }
        return reply.code(200).send({
            statusCode: 200,
            message: "succes",
            data,
        });
    }
}

export default new PhoneController();
