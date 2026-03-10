import { Injectable } from '@nestjs/common';
// （第十章 nestjs 提供者）
@Injectable()
export class AppService2 {
  getHello(): string {
    return 'Hello World! service2';
  }
}
