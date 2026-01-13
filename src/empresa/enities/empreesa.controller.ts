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
import { EmpresaService } from "./empresa.service";
import { CreateEmpresa } from "../dto/crear-empresa.dto";
import { UpdateEmpresa } from "../dto/update-empresa.dto";

@Controller("empresa")
export class EmpresaController{
    constructor(
        private readonly EmpresaService: EmpresaService
    ){}

    @Post()
    async create( @Body( new ValidationPipe ) createEmpresaDto: CreateEmpresa){
        return await this.EmpresaService.create( createEmpresaDto );
    }

    @Patch(":id_empresa")
    async update( @Param("id_empresa") id_empresa: number, @Body(new ValidationPipe) updateEmpresaDtop: UpdateEmpresa ){
        return await this.EmpresaService.update(id_empresa, updateEmpresaDtop);
    }

    @Get(":id_empresa")
    async findOne( @Param("id_empresa") id_empresa: number ){
        return this.EmpresaService.findOne( id_empresa);
    }

    @Get()
    async findAll(){
        return this.EmpresaService.findAll();
    }

    @Delete(":id_empresa")
    async remove( @Param("id_empresa") id_empresa: number ){
        return this.EmpresaService.remove( id_empresa);
    }
}