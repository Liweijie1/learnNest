import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppService2 } from './app.service2';
import { UserModule } from './user/user.module';
import { ListModule } from './list/list.module';
import { ConfigModule } from './config/config.module';
import { UploadModule } from './upload/upload.module';
import { SpiderModule } from './spider/spider.module';
import { GuardModule } from './guard/guard.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TestModule } from './test/test.module';
import { StudentModule } from './student/student.module';
import { Student } from './student/entities/student.entity'
import { MangerModule } from './manger/manger.module';

@Module({
  imports: [
    UserModule,
    ListModule,
    ConfigModule,
    ConfigModule.forRoot({ path: '/lwj' }),
    UploadModule,
    SpiderModule,
    GuardModule,
    TestModule,
    StudentModule,
    TypeOrmModule.forRoot({
      type: "mysql", //数据库类型
      username: "root", //账号
      password: "123456", //密码
      host: "localhost", //host
      port: 3306, //
      database: "learn_nest", //库名
      entities: [__dirname + '/**/*.entity{.ts,.js}'], //实体文件
      synchronize: true, //synchronize字段代表是否自动将实体类同步到数据库,生产环境中应该设置为false
      retryDelay: 500, //重试连接数据库间隔
      retryAttempts: 10,//重试连接数据库的次数
      autoLoadEntities: true, //如果为true,将自动加载实体 forFeature()方法注册的每个实体都将自动添加到配置对象的实体数组中
    }),
    MangerModule,
  ],
  controllers: [AppController],
  // （第十章 nestjs 提供者）AppService2 被注入到 AppModule 的 providers 数组中
  providers: [AppService, AppService2],
})
export class AppModule { }
