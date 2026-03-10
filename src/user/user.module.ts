import { Module, NestModule, MiddlewareConsumer,RequestMethod } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { Logger } from 'src/middleware'
@Module({
  controllers: [UserController],
  providers: [UserService],
  //导出modules,导出之后就可以在app.module.ts中导入
  exports: [UserService]
})
export class UserModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // 用法1：基于路径字符串匹配
    // 效果：Logger中间件将应用于所有以 'user' 开头的路由
    // 例如：/user, /user/profile, /user/123 都会触发该中间件
    // consumer.apply(Logger).forRoutes('user')

    // 用法2：基于控制器类匹配
    // 效果：Logger中间件将应用于UserController中定义的所有路由
    // 例如：如果在UserController中有 @Get() 和 @Post() 方法，都会触发该中间件
    // consumer.apply(Logger).forRoutes(UserController)

    // 用法3：基于路由配置对象精确匹配
    // 效果：Logger中间件只应用于精确匹配 '/user' 路径且为 GET 方法的请求
    // 这意味着：GET /user 会触发中间件，但 POST /user 或 GET /user/profile 不会触发
    // consumer.apply(Logger).forRoutes({
    //   path: 'user',
    //   method: RequestMethod.GET
    // })
  }
}
