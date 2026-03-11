import { Controller, UseGuards, Get, SetMetadata, Req } from '@nestjs/common';
import { GuardService } from './guard.service';
import { RoleGuard } from './role/role.guard';
import { Role,ReqUrl } from './role/role.decorator'
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
/**
* 守卫控制器 (GuardController)
* 演示如何在控制器级别和方法级别使用守卫进行权限控制
* 路由前缀: /guard
*/
@Controller('guard')  // 定义控制器路由前缀，所有接口路径以 /guard 开头
@ApiTags('守卫') // 定义 接口文档的分组 标签
@UseGuards(RoleGuard) // 【控制器级别守卫】应用于该控制器下的所有方法
export class GuardController {
  /**
   * 构造函数 - 注入 GuardService 业务服务
   * @param guardService - 处理业务逻辑的服务类
   */
  constructor(private readonly guardService: GuardService) { }

  /**
   * GET 接口 - /guard
   * 演示方法级别的元数据设置和守卫执行流程
   * @returns string - 返回服务层提供的问候语
   */
  //  @Get()  // 定义 HTTP GET 方法，完整路径: GET /guard
  //  @SetMetadata('roles', ['admin'])  // 【元数据设置】为该处理器附加 roles 元数据，值为 ['admin']
  //                                   // RoleGuard 中通过 Reflector.get('roles', ...) 读取此数据
  //  getHello(): string {
  //    return this.guardService.getHello();
  //  }

  // http://localhost:3000/guard?role=admin  // 测试该接口，附带参数 role=admin
  @Get()
  @Role('admin') //使用自定义装饰器该处理器附加 roles 元数据
  @ApiOperation({ summary: '获取问候语', description: '获取服务层提供的问候语' }) // 定义接口文档的摘要描述
  getHello(@ReqUrl("123") url:string): string { //自定义参数装饰器，该处理器附加 url 元数据，值为 "123"
    console.log("url===",url);
    return this.guardService.getHello();
  }
}