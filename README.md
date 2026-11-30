# 🎓 NestJS Students API (In-Memory Array)



API sederhana berbasis **NestJS** untuk mengelola data mahasiswa (*Students*) menggunakan penyimpanan sementara berbasis **Array** (*In-memory storage*). Proyek ini dirancang untuk memahami konsep dasar arsitektur NestJS (Module, Controller, Service, dan DTO) serta implementasi dokumentasi API otomatis menggunakan **Swagger (OpenAPI)**.



---



## 📋 Fitur Utama



- **CRUD Operations**: Membuat, membaca, memperbarui, dan menghapus data mahasiswa.

- **In-Memory Storage**: Penyimpanan data cepat menggunakan tipe data `Array` di dalam Service (tanpa database eksternal).

- **Data Validation**: Validasi input menggunakan `class-validator` dan `class-transformer`.

- **Standardized Response**: Format respons API seragam menggunakan `ResponseDto`.

- **API Documentation**: Dokumentasi interaktif otomatis menggunakan `@nestjs/swagger`.



---



## 🛠️ Teknologi yang Digunakan



- [Node.js](https://nodejs.org/) (v18+)

- [NestJS](https://nestjs.com/)

- [TypeScript](https://www.typescriptlang.org/)

- [Swagger UI](https://swagger.io/)



---



## 🚀 Cara Menjalankan Proyek



1. **Clone repositori ini**

   ```bash

   git clone https://github.com/username/nestjs-students-array.git

   cd nestjs-students-array

   ```



2. **Install dependencies**

   ```bash

   npm install

   ```



3. **Jalankan server dalam mode development**

   ```bash

   npm run start:dev

   ```



---



## 📌 Daftar Endpoint API



| Method | Endpoint | Deskripsi |

| :--- | :--- | :--- |

| `POST` | `/students` | Menambahkan data mahasiswa baru ke array |

| `GET` | `/students` | Mengambil seluruh daftar mahasiswa |

| `GET` | `/students/:id` | Mengambil detail mahasiswa berdasarkan ID |

| `PATCH` | `/students/:id` | Memperbarui data mahasiswa berdasarkan ID |

| `DELETE` | `/students/:id` | Menghapus data mahasiswa dari array |



---



## 💻 Cuplikan Kode Utama (*Code Snippets*)



### 1. Data Transfer Objects (DTO)



#### `src/student/dto/data-student.dto.ts`

```typescript

export class DataStudent {

  id: number;

  name: string;

  email: string;

  major: string;

}

```



#### `src/student/dto/create-student.dto.ts`

```typescript

import { IsEmail, IsInt, IsNotEmpty, IsString } from 'class-validator';



export class CreateStudentDto {

  @IsNotEmpty({ message: 'Wajib diisi' })

  @IsInt({ message: 'Harus berupa integer' })

  id: number;



  @IsNotEmpty({ message: 'Nama wajib diisi' })

  @IsString({ message: 'Nama harus berupa string' })

  @MinLength(3, { message: 'Nama maksimal 3 karakter' })

  name: string;



  @IsNotEmpty({ message: 'Email wajib diisi' })

  @IsString({ message: 'Email harus berupa string' })

  @IsEmail()

  email: string;



  @IsNotEmpty({ message: 'Jurusan wajib diisi' })

  @IsString({ message: 'Jurusan harus berupa string' })

  major: string;

}

```



#### `src/student/dto/update-student.dto.ts`

```typescript

import { IsEmail, IsOptional, IsString } from 'class-validator';



export class UpdateStudentDto {

  @IsOptional()

  @IsString({ message: 'Nama harus berupa string' })

  @MinLength(3, { message: 'Nama maksimal 3 karakter' })

  name?: string;



  @IsOptional()

  @IsString({ message: 'Email harus berupa string' })

  @IsEmail()

  email?: string;



  @IsOptional()

  @IsString({ message: 'Jurusan harus berupa string' })

  major?: string;

}

```



#### `src/student/dto/response.dto.ts`

```typescript

import { DataStudent } from './data-student.dto.js';



export class ResponseDto {

  statusCode: number;

  data?: DataStudent;

  datas?: DataStudent[];

  errors?: string;

  message: string;

}

```



### 2. Controller (`src/student/student.controller.ts`)



```typescript

import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';

import { StudentService } from './student.service.js';

import { CreateStudentDto } from './dto/create-student.dto.js';

import { UpdateStudentDto } from './dto/update-student.dto.js';

import { ResponseDto } from './dto/response.dto.js';



@Controller('students')

export class StudentController {

  constructor(private readonly studentService: StudentService) {}



  @Post()

  create(@Body() createStudentDto: CreateStudentDto) {

    const createdData = this.studentService.create(createStudentDto);



    const response = new ResponseDto();

    response.message = 'Berhasil menambah data';

    response.data = createdData;

    response.statusCode = 201;

    return response;

  }



  @Get()

  findAll() {

    const response = new ResponseDto();

    response.datas = this.studentService?.findAll();

    response.message = 'Berhasil mengambil data';

    response.statusCode = 200;



    return response;

  }



  @Get(':id')

  findOne(@Param('id') id: number) {

    const response = new ResponseDto();

    response.data = this.studentService.findOne(id);

    if (!response.data) {

      throw new NotFoundException(`User with ID ${id} not found`);

    }

    response.message = 'Berhasil mengambil data';

    response.statusCode = 200;



    return response;

  }



  @Patch(':id')

  update(@Param('id') id: number, @Body() updateStudentDto: UpdateStudentDto) {

    this.studentService.update(id, updateStudentDto);

    const updatedData = this.studentService.findOne(id);

    if (!updatedData) {

      throw new NotFoundException(`User with ID ${id} not found`);

    }



    const response = new ResponseDto();

    response.message = 'Berhasil mengubah data';

    response.data = updatedData;

    response.statusCode = 201;

    return response;

  }



  @Delete(':id')

  remove(@Param('id') id: number) {

    this.studentService.remove(id);

    const response = new ResponseDto();

    response.message = 'Berhasil menghapus data';

    response.statusCode = 200;

    return response;

  }

}

```



---



## 📸 Screenshot Dokumentasi API (Swagger UI)

### 1. Contoh Eksekusi `POST /students`

![Post Student](./docs/post.png)

### 2. Contoh Eksekusi `GET /students`

![Get Students](./docs/get.png)

### 3. Contoh Eksekusi `GET /students/:id`

![Get Students](./docs/get-one.png)

### 4. Contoh Eksekusi `PATCH /students/:id`

![Get Students](./docs/patch.png)

### 5. Contoh Eksekusi `DELETE /students/:id`

![Get Students](./docs/delete.png)