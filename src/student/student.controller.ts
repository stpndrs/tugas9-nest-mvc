import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import { StudentService } from './student.service.js';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';
import { DataStudent } from './dto/data-student.dto.js';
import { ResponseDto } from './dto/response.dto.js';

@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) { }

  @Post()
  create(@Body() createStudentDto: CreateStudentDto) {
    // update
    let createdData = this.studentService.create(createStudentDto)

    const response = new ResponseDto()
    response.message = "Berhasil menambah data"
    response.data = createdData
    response.statusCode = 201
    return response
  }

  @Get()
  findAll() {
    const response = new ResponseDto()
    response.datas = this.studentService?.findAll()
    response.message = "Berhasil mengambil data"
    response.statusCode = 200

    return response;
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    const response = new ResponseDto()
    response.data = this.studentService.findOne(id)
    if (!response.data) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    response.message = "Berhasil mengambil data"
    response.statusCode = 200

    return response;
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() updateStudentDto: UpdateStudentDto) {
    // update
    this.studentService.update(id, updateStudentDto)
    let updatedData = this.studentService.findOne(id)
    if (!updatedData) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const response = new ResponseDto()
    response.message = "Berhasil mengubah data"
    response.data = updatedData
    response.statusCode = 201
    return response
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    this.studentService.remove(id)
    const response = new ResponseDto()
    response.message = "Berhasil menghapus data"
    response.statusCode = 200
    return response
  }
}
