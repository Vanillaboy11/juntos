/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { ConflictException, Injectable, Logger } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from '@prisma/client';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);
  users: any;
  constructor(private readonly prisma: PrismaService) {}

  findById(username: string): User | undefined {
    return this.users.find(
      (user: { username: string }) => user.username === username,
    );
  }

  async create(createUserDto: CreateUserDto) {
    const emailExist = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (emailExist) {
      this.logger.error('El email ${createUserDto.email} ya existe');
      throw new ConflictException('El correo ya esta registrado');
    }

    return this.prisma.user.create({
      data: createUserDto,
    });
  }

  findAll() {
    return this.prisma.user.findMany();
  }

  findOne(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
  }

  remove(id: number) {
    return this.prisma.user.update({
      where: { id },
      data: { oculto: true },
    });
  }
}
