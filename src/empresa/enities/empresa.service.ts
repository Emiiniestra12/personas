import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Empresa } from "./empresa.entity";
import { CreateEmpresa } from "../dto/crear-empresa.dto";
import { UpdateEmpresa } from "../dto/update-empresa.dto";

@Injectable()
export class EmpresaService{
    constructor(
        @InjectRepository( Empresa )
        private empresaRepository: Repository<Empresa>
    ){}

    async create( createEmpresaDto: CreateEmpresa ){
        const register = this.empresaRepository.create(createEmpresaDto);
        return await this.empresaRepository.save(register);
    }

    async update( id_empresa: number, updateEmpresaDto: UpdateEmpresa ){
        return await this.empresaRepository.update(id_empresa,updateEmpresaDto);
    }

    async findOne( id_empresa: number ){
        return await this.empresaRepository.findBy({id_empresa});
    }

    async findAll(){
        return await this.empresaRepository.find();
    }

    async remove( id_empresa: number ){
        return await this.empresaRepository.delete(id_empresa);
    }
}