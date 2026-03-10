// 导入 class-validator 库中的验证装饰器
// IsNotEmpty: 验证字段不能为空
// IsString: 验证字段必须是字符串类型
// IsNumber: 验证字段必须是数字类型
// Length: 验证字符串的长度必须在指定范围内
import { IsNotEmpty, IsString, IsNumber, Length } from 'class-validator';

/**
 * 创建用户的数据传输对象（DTO）
 * 用于验证和传递创建用户接口的请求数据
 */
export class CreateUserDto {
    /**
     * 用户名称
     * @example "张三"
     */
    @IsString()              // 验证：name 必须是字符串类型
    @IsNotEmpty()             // 验证：name 不能为空（不能是空字符串、null 或 undefined）
    @Length(3, 10, {         // 验证：name 长度必须在 3 到 10 个字符之间
        message: 'Name must be between 3 and 10 characters long'  // 自定义错误提示信息
    })
    name: string;             // 声明 name 字段为字符串类型

    /**
     * 用户年龄
     * @example 18
     */
    @IsNumber()              // 验证：age 必须是数字类型
    age: number;              // 声明 age 字段为数字类型
}