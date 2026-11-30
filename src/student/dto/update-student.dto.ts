import { IsEmail, IsOptional, IsString, MinLength } from "class-validator"

export class UpdateStudentDto {

    @IsOptional()
    @IsString({ message: 'Nama harus berupa string' })
    @MinLength(3, { message: 'Nama maksimal 3 karakter' })
    name?: string

    @IsOptional()
    @IsString({ message: 'Email harus berupa string' })
    @IsEmail()
    email?: string

    @IsOptional()
    @IsString({ message: 'Jurusan harus berupa string' })
    major?: string

}