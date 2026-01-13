import { Module } from "@nestjs/common";
import { PedidoService } from "./pedido1.service";
import { PedidoController } from "./pedido.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Pedido } from "./pedido1.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Pedido,
        ]),
    ],
    controllers: [ PedidoController ],
    providers: [ PedidoService ]
})
export class PedidoModule{}