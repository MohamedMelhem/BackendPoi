import { Test, TestingModule } from '@nestjs/testing';
import { PoikController } from './poik.controller.js';
import { PoikService } from './poik.service.js';

describe('PoikController', () => {
  let controller: PoikController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PoikController],
      providers: [PoikService],
    }).compile();

    controller = module.get<PoikController>(PoikController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
