import { Module } from "@nestjs/common";
import { EmpresaService } from "./empresa.service";
import { EmpresaController } from "./empreesa.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Empresa } from "./empresa.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Empresa,
        ]),
    ],
    controllers: [ EmpresaController ],
    providers: [ EmpresaService ]
})
export class EmpresaModule{}