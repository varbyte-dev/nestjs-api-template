import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { PaginationDto } from './pagination.dto';

describe('PaginationDto', () => {
  it('should validate with default values', async () => {
    const dto = plainToInstance(PaginationDto, {});

    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.page).toBe(1);
    expect(dto.per_page).toBe(20);
  });

  it('should accept valid page number', async () => {
    const dto = plainToInstance(PaginationDto, {
      page: 2,
    });

    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.page).toBe(2);
  });

  it('should accept valid per_page number', async () => {
    const dto = plainToInstance(PaginationDto, {
      per_page: 50,
    });

    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.per_page).toBe(50);
  });

  it('should fail with page less than 1', async () => {
    const dto = plainToInstance(PaginationDto, {
      page: 0,
    });

    const errors = await validate(dto);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('page');
  });

  it('should fail with negative page', async () => {
    const dto = plainToInstance(PaginationDto, {
      page: -1,
    });

    const errors = await validate(dto);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('page');
  });

  it('should fail with per_page less than 1', async () => {
    const dto = plainToInstance(PaginationDto, {
      per_page: 0,
    });

    const errors = await validate(dto);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('per_page');
  });

  it('should fail with per_page greater than 100', async () => {
    const dto = plainToInstance(PaginationDto, {
      per_page: 101,
    });

    const errors = await validate(dto);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('per_page');
  });

  it('should transform string values to numbers', async () => {
    const dto = plainToInstance(PaginationDto, {
      page: '3',
      per_page: '30',
    });

    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.page).toBe(3);
    expect(dto.per_page).toBe(30);
  });

  it('should accept maximum per_page of 100', async () => {
    const dto = plainToInstance(PaginationDto, {
      per_page: 100,
    });

    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.per_page).toBe(100);
  });

  it('should accept large page numbers', async () => {
    const dto = plainToInstance(PaginationDto, {
      page: 999999,
    });

    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.page).toBe(999999);
  });
});
