import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';

/**
 * 角色守卫 (RoleGuard)
 * 用于验证请求用户是否具有访问特定接口所需的权限角色
 * 通过 @SetMetadata('roles', ['admin', 'user']) 装饰器在控制器方法上定义所需角色
 */
@Injectable()
export class RoleGuard implements CanActivate {
  /**
   * 构造函数 - 注入 Reflector 用于读取元数据
   * @param Reflector - NestJS 核心提供的反射器，用于获取控制器/处理器上的元数据
   */
  constructor(private Reflector: Reflector) {}

  /**
   * 守卫核心方法 - 决定是否放行当前请求
   * @param context - 执行上下文，包含请求、响应、处理器等信息
   * @returns boolean | Promise<boolean> | Observable<boolean> - 返回 true 放行，false 拒绝
   */
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    
    // 【步骤1】通过 Reflector 获取当前处理器（方法）上定义的 'roles' 元数据
    // 这些角色通常通过 @SetMetadata('roles', ['admin']) 或自定义装饰器设置
    const admin = this.Reflector.get<string[]>('roles', context.getHandler());
    console.log("admin===", admin);  // 打印获取到的所需角色列表，如: ['admin']
    
    // 【步骤2】从执行上下文中获取 HTTP 请求对象
    // switchToHttp() 切换到 HTTP 上下文，getRequest() 获取底层 Express 的 Request 对象
    const req = context.switchToHttp().getRequest<Request>();
    
    // 【步骤3】打印调试信息，查看请求查询参数中的 role 值
    // 注意：req.query.role 来自 URL 查询参数 (?role=xxx)，安全性较低，生产环境建议从 JWT/Session 获取
    console.log("经过了守卫", req.query.role);  // 如 URL 为 ?role=admin，则打印 "admin"
    
    // 【步骤4】权限校验逻辑
    // 检查从元数据获取的允许角色列表(admin)是否包含请求中传入的角色(req.query.role)
    // 使用类型断言 as string 将 query 参数转换为字符串类型
    if (admin.includes(req.query.role as string)) {
      return true;  // 角色匹配，允许访问
    }
    
    return false;  // 角色不匹配，拒绝访问（NestJS 会自动抛出 403 Forbidden）
  }
}