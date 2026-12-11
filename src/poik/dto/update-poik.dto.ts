import { PartialType } from '@nestjs/mapped-types';
import { CreatePoikDto } from './create-poik.dto.js';

export class UpdatePoikDto extends PartialType(CreatePoikDto) {}
