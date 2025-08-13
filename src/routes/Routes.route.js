import userControllerontroller from "../controllers/user.controller.js";
import phoneController from "../controllers/phone.controller.js";
import addressController from "../controllers/address.controller.js";

export class Routes {
    static userRouter(fastify, _options) {
        fastify
            .post("/", userControllerontroller.create)
            .get("/", userControllerontroller.getAll)
            .get("/:id", userControllerontroller.getById)
            .patch("/:id", userControllerontroller.update)
            .delete("/:id", userControllerontroller.delete);
    }

    static phoneRouter(fastify, _options) {
        fastify
            .post("/", phoneController.create)
            .get("/", phoneController.getAll)
            .get("/:id", phoneController.getByPhone)
            .patch("/:id", phoneController.update)
            .delete("/:id", phoneController.delete);
    }

    static addresRouter(fastify, _options) {
        fastify
            .post("/", addressController.create)
            .get("/", addressController.getAll)
            .get("/:id", addressController.getByaddress)
            .patch("/:id", addressController.update)
            .delete("/:id", addressController.delete);
    }
}
