import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Pedido{
    @PrimaryGeneratedColumn()
    id_pedido: number;

    @Column()
    estado: string;

    @Column()
    departamento: string;
    
    @Column()
    correo:  string;

    @Column()
    prioridad:  string;

    @Column('text', { nullable: true })
    imagen: string;
}