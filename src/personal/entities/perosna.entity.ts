import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";
import { status } from "../enum/status.enum";

@Entity()
export class Persona {

  @PrimaryGeneratedColumn()
  id_persona: number;

  @Column({ length: 255 })
  nombre: string;

  @Column({ length: 10 })
  telefono: string;

  @Column({ length: 255 })
  correo: string;

  @Column({ length: 6 })
  codigoe: string;

  @Column({
    type: "enum",
    enum: status,
  })
  status: status;
}
