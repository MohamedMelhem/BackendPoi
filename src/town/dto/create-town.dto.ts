import { IsPositive, IsString } from "class-validator";

export class CreateTownDto {
    @IsString()
    name :  String
    @IsPositive()
  population : number
  area : number


}
