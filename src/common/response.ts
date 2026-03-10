// 从 @nestjs/common 导入所需的装饰器和接口
import { Injectable, NestInterceptor, CallHandler } from '@nestjs/common'
// 从 rxjs 导入 Observable 用于处理异步数据流
import { Observable } from 'rxjs';
// 从 rxjs/operators 导入 map 操作符用于转换数据
import { map } from 'rxjs/operators';

// 定义泛型接口 Data，用于规范响应数据的格式
// T 是传入的数据类型，data 字段存储实际返回的数据
interface Data<T> {
    data: T;  // 实际返回的业务数据
}

/**
 * 统一响应格式拦截器
 * 将所有控制器返回的数据统一包装成 { data: T, message: 'success' } 格式
 * @template T - 业务数据的类型
 */
@Injectable()  // 标记该类可以被 NestJS 的依赖注入系统管理
export class ChangeToResponseInterceptor<T> implements NestInterceptor {
    /**
     * 拦截方法，在每个请求处理之前和之后执行
     * @param context - 执行上下文，包含请求和响应的信息
     * @param next - 调用处理程序，用于执行下一个处理步骤
     * @returns Observable<Data<T>> - 返回包装后的响应数据流
     */
    intercept(context: any, next: CallHandler): Observable<Data<T>> {
        // next.handle() 执行控制器方法，返回一个 Observable
        // 使用 pipe 和 map 操作符转换返回的数据
        return next.handle().pipe(
            // map 操作符将控制器返回的数据转换成统一格式
            map((data: T) => {
                return {
                    data: data,      // 原始业务数据
                    message: 'success' // 添加成功状态信息
                }
            })
        )
    }
}