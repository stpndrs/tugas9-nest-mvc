import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';
import { DataStudent } from './dto/data-student.dto.js';

@Injectable()
export class StudentService {
  data: DataStudent[] = [{
    id: 1,
    name: "Stevan ",
    email: "stevan@gmail.com",
    major: 'RPL'
  }]

  findAll(): DataStudent[] {
    return this.data
  }

  findOne(id: number): DataStudent {
    let data = this.data.find(d => d.id == id)
    if (!data) throw new NotFoundException('Not found')
    return data
  }

  create(createStudentDto: CreateStudentDto): DataStudent {
    this.data.push(createStudentDto)
    return createStudentDto
  }

  update(id: number, updateStudentDto: UpdateStudentDto): void {
    let d = this.findOne(id)
    if (!d) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }
    Object.assign(d, updateStudentDto)
  }

  remove(id: number): void {
    this.data = this.data.filter((d) => d.id !== id)
  }
}
