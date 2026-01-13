import { 
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    ValidationPipe
} from "@nestjs/common";
import { PedidoService } from "./pedido1.service";
import { CreatePedido } from "../dto/crear-pedido.dto";
import { UpdatePedido } from "../dto/update-pedidio.dto";

@Controller("pedido")
export class PedidoController{
    constructor(
        private readonly PedidoService: PedidoService
    ){}

    @Post()
    async create( @Body( new ValidationPipe ) createPedidoDto: CreatePedido){
        return await this.PedidoService.create( createPedidoDto );
    }

    @Patch(":id_pedido")
    async update( @Param("id_pedido") id_pedido: number, @Body(new ValidationPipe) updatePedidoDtop: UpdatePedido ){
        return await this.PedidoService.update(id_pedido, updatePedidoDtop);
    }

    @Get(":id_pedido")
    async findOne( @Param("id_pedido") id_pedido: number ){
        return this.PedidoService.findOne( id_pedido );
    }

    @Get()
    async findAll(){
        return this.PedidoService.findAll();
    }

    @Delete(":id_pedido")
    async remove( @Param("id_pedido") id_pedido: number ){
        return this.PedidoService.remove( id_pedido);
    }
}