import { IsEmail, IsInt, IsNotEmpty, IsString, MinLength } from "class-validator"

export class CreateStudentDto {
    @IsNotEmpty({ message: 'Wajib diisi' })
    @IsInt({ message: 'Harus berupa integer' })
    id: number

    @IsNotEmpty({ message: 'Nama wajib diisi' })
    @IsString({ message: 'Nama harus berupa string' })
    @MinLength(3, { message: 'Nama maksimal 3 karakter' })
    name: string

    @IsNotEmpty({ message: 'Email wajib diisi' })
    @IsString({ message: 'Email harus berupa string' })
    @IsEmail()
    email: string

    @IsNotEmpty({ message: 'Jurusan wajib diisi' })
    @IsString({ message: 'Jurusan harus berupa string' })
    major: string
}