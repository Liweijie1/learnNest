import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppService2 } from './app.service2';
import { UserModule } from './user/user.module';
import { ListModule } from './list/list.module';
import { ConfigModule } from './config/config.module';
import { UploadModule } from './upload/upload.module';
import { SpiderModule } from './spider/spider.module';

@Module({
  imports: [UserModule, ListModule, ConfigModule, ConfigModule.forRoot({path:'/lwj'}), UploadModule, SpiderModule],
  controllers: [AppController],
  // （第十章 nestjs 提供者）AppService2 被注入到 AppModule 的 providers 数组中
  providers: [AppService, AppService2],
})
export class AppModule {}
