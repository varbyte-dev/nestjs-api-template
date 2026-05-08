import { Test, TestingModule } from '@nestjs/testing';
import { PaginationService } from './pagination.service';
import { PaginationDto } from './dto/pagination.dto';
import { Repository } from 'typeorm';

// Mock entity for testing
class MockEntity {
  id: number;
  name: string;
}

describe('PaginationService', () => {
  let service: PaginationService;
  let mockRepository: jest.Mocked<Repository<MockEntity>>;

  const mockItems: MockEntity[] = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' },
  ];

  beforeEach(async () => {
    mockRepository = {
      findAndCount: jest.fn(),
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [PaginationService],
    }).compile();

    service = module.get<PaginationService>(PaginationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('paginate', () => {
    it('should return paginated results', async () => {
      const paginationDto: PaginationDto = {
        page: 1,
        per_page: 10,
      };

      mockRepository.findAndCount.mockResolvedValue([mockItems, 25]);

      const result = await service.paginate(mockRepository, paginationDto);

      expect(result.items).toEqual(mockItems);
      expect(result.meta).toEqual({
        page: 1,
        per_page: 10,
        total: 25,
        total_pages: 3,
      });
      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        skip: 0,
        take: 10,
      });
    });

    it('should calculate correct skip for page 2', async () => {
      const paginationDto: PaginationDto = {
        page: 2,
        per_page: 10,
      };

      mockRepository.findAndCount.mockResolvedValue([mockItems, 25]);

      await service.paginate(mockRepository, paginationDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        skip: 10,
        take: 10,
      });
    });

    it('should pass additional options to repository', async () => {
      const paginationDto: PaginationDto = {
        page: 1,
        per_page: 10,
      };

      const options = {
        where: { name: 'test' },
        order: { id: 'ASC' },
      };

      mockRepository.findAndCount.mockResolvedValue([mockItems, 25]);

      await service.paginate(mockRepository, paginationDto, options);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        skip: 0,
        take: 10,
        where: { name: 'test' },
        order: { id: 'ASC' },
      });
    });

    it('should handle empty results', async () => {
      const paginationDto: PaginationDto = {
        page: 1,
        per_page: 10,
      };

      mockRepository.findAndCount.mockResolvedValue([[], 0]);

      const result = await service.paginate(mockRepository, paginationDto);

      expect(result.items).toEqual([]);
      expect(result.meta).toEqual({
        page: 1,
        per_page: 10,
        total: 0,
        total_pages: 0,
      });
    });
  });

  describe('createMeta', () => {
    it('should create pagination metadata', () => {
      const result = service.createMeta(1, 10, 25);

      expect(result).toEqual({
        page: 1,
        per_page: 10,
        total: 25,
        total_pages: 3,
      });
    });

    it('should round up total pages', () => {
      const result = service.createMeta(1, 10, 21);

      expect(result.total_pages).toBe(3);
    });

    it('should handle exact page division', () => {
      const result = service.createMeta(1, 10, 30);

      expect(result.total_pages).toBe(3);
    });

    it('should handle single page', () => {
      const result = service.createMeta(1, 10, 5);

      expect(result.total_pages).toBe(1);
    });
  });
});
