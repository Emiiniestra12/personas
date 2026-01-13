import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Pedido } from "./pedido1.entity";
import { CreatePedido } from "../dto/crear-pedido.dto";
import { UpdatePedido } from "../dto/update-pedidio.dto";

@Injectable()
export class PedidoService{
    constructor(
        @InjectRepository( Pedido )
        private pedidoRepository: Repository<Pedido>
    ){}

    async create( createPedidoDto: CreatePedido ){
        const register = this.pedidoRepository.create(createPedidoDto);
        return await this.pedidoRepository.save(register);
    }

    async update( id_pedido: number, updatePedidoDto: UpdatePedido ){
        return await this.pedidoRepository.update(id_pedido,updatePedidoDto);
    }

    async findOne( id_pedido: number ){
        return await this.pedidoRepository.findBy({id_pedido});
    }

    async findAll(){
        return await this.pedidoRepository.find();
    }

    async remove( id_pedido: number ){
        return await this.pedidoRepository.delete(id_pedido);
    }
}
