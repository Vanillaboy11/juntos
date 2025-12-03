import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { User } from './entities/user.entity';

const respuesta: User = {
  id: 1,
  email: 'test@example.com',
  password: 'password',
  createdAt: new Date(),
  updatedAt: new Date(),
  oculto: false,
};

describe('UserService', () => {
  let service: UserService;
  let prismaService: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: PrismaService,
          useValue: {
            user: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a user', async () => {
      const user = {
        email: 'test@example.com',
        password: 'password',
      };

      jest.spyOn(prismaService.user, 'create').mockResolvedValue(respuesta);

      const result = await service.create(user);
      expect(result).toEqual(respuesta);
      expect(prismaService.user.create).toHaveBeenCalledWith({
        data: user,
      });
    });
  });

  describe('findAll', () => {
    it('should return all users', async () => {
      const usuarios: User[] = [respuesta];
      jest.spyOn(prismaService.user, 'findMany').mockResolvedValue(usuarios);

      const result = await service.findAll();
      expect(result).toEqual(usuarios);
      expect(prismaService.user.findMany).toHaveBeenCalled();
    });

    it('Si la funcion no encuentra nada en la Base de Datos', async () => {
      jest.spyOn(prismaService.user, 'findMany').mockResolvedValue([]);

      const result = await service.findAll();
      expect(result).toEqual([]);
      expect(prismaService.user.findMany).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a user', async () => {
      jest.spyOn(prismaService.user, 'findUnique').mockResolvedValue(respuesta);

      const result = await service.findOne(1);
      expect(result).toEqual(respuesta);
      expect(prismaService.user.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });

    it('Si la funcion no encuentra nada en la Base de Datos', async () => {
      jest.spyOn(prismaService.user, 'findUnique').mockResolvedValue(null);

      const result = await service.findOne(1);
      expect(result).toEqual(null);
      expect(prismaService.user.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });
});
