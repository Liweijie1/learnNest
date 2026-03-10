import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
@Injectable()
export class UserPipe implements PipeTransform {
  async transform(value: any, metadata: ArgumentMetadata) {
    // const DTO = plainToInstance(metadata.metatype!, value)
    // console.log("DTO===",DTO);
    // const errors = await validate(DTO)
    // console.log(errors);
    return value;
  }
}
//这段代码只是示例，后面可以用nestjs提供的 ValidationPipe 来代替