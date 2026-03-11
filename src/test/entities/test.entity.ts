import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Generated } from "typeorm";

@Entity("test")
export class Test {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 50 })
    name: string;

    @Column({select:true,comment:"注释", default:"默认值",nullable:true})
    password: string;

    @Generated("uuid")
    uuid: string;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Date;

    @Column({
        type: "enum",
        enum: ["active", "inactive"],
        default: "active"
    })
    status: string;
}
