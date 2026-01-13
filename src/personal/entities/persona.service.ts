import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Persona } from "./perosna.entity";
import { CreatePersona } from "../dto/crear-persona.dto";
import { UpdatePersona } from "../dto/update-persona.dto";

@Injectable()
export class PersonaService{
    constructor(
        @InjectRepository( Persona )
        private personaRepository: Repository<Persona>
    ){}

    async create( createPersonaDto: CreatePersona ){
        const register = this.personaRepository.create(createPersonaDto);
        return await this.personaRepository.save(register);
    }

    async update( id_persona: number, updatePersonaDto: UpdatePersona ){
        return await this.personaRepository.update(id_persona,updatePersonaDto);
    }

    async findOne( id_persona: number ){
        return await this.personaRepository.findBy({id_persona});
    }

    async findAll(){
        return await this.personaRepository.find();
    }

    async remove( id_persona: number ){
        return await this.personaRepository.delete(id_persona);
    }
}
