import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { AppService2 } from './app.service2';
import { UserService } from './user/user.service';

@Controller('get')
export class AppController {
  constructor(private readonly appService: AppService, private readonly appService2: AppService2, private readonly userService: UserService) {}

  @Get('hello')
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('hello2')
  getHello2(): string {
    return this.appService2.getHello();
  }
  
  @Get('findAll')
  findAll(): string {
    return this.userService.findAll();
  }
  
  @Get('lwj')
  getLwj(): string {
    return this.appService.getLwj();
  }
}
