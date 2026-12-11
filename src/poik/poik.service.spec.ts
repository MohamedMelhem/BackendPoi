import { Test, TestingModule } from '@nestjs/testing';
import { PoikService } from './poik.service.js';

describe('PoikService', () => {
  let service: PoikService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PoikService],
    }).compile();

    service = module.get<PoikService>(PoikService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
