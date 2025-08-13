import address from "../services/address.service.js";

class addressController {
    async create(request, reply) {
        const data = await address.create(ctx.request.body);
        return reply.code(201).send({
            statusCode: 201,
            data,
        });
    }

    async getAll(request, reply) {
        const data = await address.getAll();
        return reply.code(200).send({
            statusCode: 200,
            data,
        });
    }

    async getByaddress(request, reply) {
        const data = await address.getByaddress(request.body);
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
        const data = await address.update(request.params.id, request.body);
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
        const data = await address.delete(request.params.id);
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
}

export default new addressController();
