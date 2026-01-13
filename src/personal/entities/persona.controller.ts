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
import { PersonaService } from "./persona.service";
import { CreatePersona } from "../dto/crear-persona.dto";
import { UpdatePersona } from "../dto/update-persona.dto";

@Controller("persona")
export class PersonaController{
    constructor(
        private readonly PersonaService: PersonaService
    ){}

    @Post()
    async create( @Body( new ValidationPipe ) createPersonaDto: CreatePersona){
        return await this.PersonaService.create( createPersonaDto );
    }

    @Patch(":id_persona")
    async update( @Param("id_persona") id_persona: number, @Body(new ValidationPipe) updatePersonaDtop: UpdatePersona ){
        return await this.PersonaService.update(id_persona, updatePersonaDtop);
    }

    @Get(":id_persona")
    async findOne( @Param("id_persona") id_persona: number ){
        return this.PersonaService.findOne( id_persona );
    }

    @Get()
    async findAll(){
        return this.PersonaService.findAll();
    }

    @Delete(":id_persona")
    async remove( @Param("id_persona") id_persona: number ){
        return this.PersonaService.remove( id_persona);
    }
}