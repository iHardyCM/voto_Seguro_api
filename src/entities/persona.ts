import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity('personas')
export class Persona {
    @PrimaryGeneratedColumn({name: 'id_persona'})
    idPersona: number;

    @Column({name: 'numero_documento'})
    numerodocumento: string;

    @Column({name: 'fecha_emision'})
    fechaemision: Date;

    @Column({name: 'digito_verificador'})
    digitoVerificador: number;
    
    @Column({name: 'nombres'})
    nombres: string;
    
    @Column({name: 'apellido_paterno'})
    apellidopaterno: string;
    
    @Column({name: 'apellido_materno'})
    apellidomaterno: string;
    
    @Column({name: 'mesa_votacion'})
    mesaVotacion: string;
    
    @Column({name: 'flag_miembre_mesa'})
    flagMiembroMesa: boolean;
    
    @Column({name: 'fecha_nacimiento'})
    fechaNacimiento: Date;
    
    @Column({name: 'estado_auditoria'})
    estadoAuditoria: string;
    
    @Column({name: 'frecha_creacion'})
    fechaCreacion: Date;
}