import { Injectable, Scope } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginationDto } from './dto/pagination.dto';
import { PaginationMeta } from './interfaces/pagination.interface';

@Injectable({ scope: Scope.TRANSIENT })
export class PaginationService {
  constructor() {}

  async paginate<T>(
    repository: Repository<T>,
    paginationDto: PaginationDto,
    options?: any,
  ): Promise<{ items: T[]; meta: PaginationMeta }> {
    const { page, per_page } = paginationDto;
    const skip = (page - 1) * per_page;

    const [items, total] = await repository.findAndCount({
      skip,
      take: per_page,
      ...options,
    });

    const totalPages = Math.ceil(total / per_page);

    const meta: PaginationMeta = {
      page,
      per_page,
      total,
      total_pages: totalPages,
    };

    return { items, meta };
  }

  createMeta(page: number, perPage: number, total: number): PaginationMeta {
    return {
      page,
      per_page: perPage,
      total,
      total_pages: Math.ceil(total / perPage),
    };
  }
}
