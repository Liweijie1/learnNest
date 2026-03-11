import { SetMetadata, createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';

/**
 * 角色装饰器：为接口设置访问权限元数据
 * 使用：@Role('admin', 'user')
 * 守卫中通过 Reflector.get('roles', ...) 读取
 */
export const Role = (...args: string[]) => SetMetadata('roles', args);

/**
 * 自定义参数装饰器：注入请求 URL
 * @param data - 使用装饰器时传入的参数，如 @ReqUrl('test')
 * @param ctx - 执行上下文，包含请求响应等信息
 * @returns 请求的 URL 路径
 * 
 * 使用示例：
 * getData(@ReqUrl() url: string) {}
 */
export const ReqUrl = createParamDecorator((data: any, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest<Request>();
  console.log("data===", data);
  return req.url;
});