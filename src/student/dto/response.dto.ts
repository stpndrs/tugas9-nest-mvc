import { IsOptional, IsString } from "class-validator"
import { DataStudent } from "./data-student.dto.js"

export class ResponseDto {

    statusCode: number
    data?: DataStudent
    datas?: DataStudent[]
    errors?: string
    message: string

}