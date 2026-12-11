import { isInt, IsInt, IsString, Min } from "class-validator";

export class CreatePoikDto {
    @IsString({message :"Szöveg",})
    @Min(3,{message : "minimum 2 betu"})
    name :  string

    @IsInt()
    @Min(1,{message : "1nél nem lehet kisebb!"})
    latitude : number
    longitude : number
    @IsInt()
    townID : number
    PoiTypeId : number



}
