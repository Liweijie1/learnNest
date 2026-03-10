import { NestFactory } from '@nestjs/core';
import { VersioningType,ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import session from 'express-session';  // 改为默认导入
import { Request, Response,NextFunction } from "express";
import cors from 'cors';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import {ChangeToResponseInterceptor} from './common/response'
import { HttpFilter } from './common/filter'

// 白名单
// const whiteList = ['/list'];  

// 全局中间件
// function MiddleWareAll(req: Request, res: Response, next: NextFunction){
//   console.log("req.originalUrl===",req.originalUrl);
//   if (whiteList.includes(req.originalUrl)) {
//     next()
//   }else{
//     res.status(403).send({message:"该地址不在白名单内"});
//   }
// }

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // // 版本控制
  // app.enableVersioning({
  //   type: VersioningType.URI,
  // });

  // // 开启session
  // app.use(session({ 
  //   secret: "lwj", 
  //   rolling: true, 
  //   name: "lwj.sid", 
  //   cookie: { maxAge: 600000 } 
  // }));

  // 允许跨域
  // app.use(cors());
  
  // 使用全局中间件
  // app.use(MiddleWareAll);

  // 配置静态资源的访问目录
  // 配置之后可以通过 http://localhost:3000/xxx 路径访问 xxx为根目录下的uploads/images下的静态资源文件
  // app.useStaticAssets(join(process.cwd(), 'uploads/images'))

  //配置之后需要通过  http://localhost:3000/lwj/xxx 路径访问 xxx为根目录下的uploads/images下的静态资源文件
  // app.useStaticAssets(join(process.cwd(), 'uploads/images'),{
  //   prefix:"/lwj"
  // })

  // 使用响应拦截器
  // app.useGlobalInterceptors(new ChangeToResponseInterceptor())

  // 使用异常过滤器
  // app.useGlobalFilters(new HttpFilter())

  // 使用全局验证管道
  app.useGlobalPipes(new ValidationPipe())

  await app.listen(3000);
}
bootstrap();