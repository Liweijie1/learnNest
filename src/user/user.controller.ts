import { Controller, Get, Post, Body, Patch, Param, Delete, Request, Query, Headers, HttpCode, Res, Req, Session, ParseIntPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as svgCaptcha from 'svg-captcha';
import { ApiBearerAuth, ApiOperation, ApiTags,ApiParam } from '@nestjs/swagger';

// 版本控制
// @Controller({
//   path: 'user',
//   version: '1'
// })

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  //获取指定的post参数
  // @Post()
  // create(@Body('name') body: any) {
  //   console.log(body);
  //   return {
  //     code:200,
  //     message: body,
  //   };
  // }

  // // 获取post所有的参数
  // @Post()
  // create(@Body() body: any) {
  //   console.log(body);
  //   return {
  //     code:200,
  //     message: body,
  //   };
  // }

  // // 获取get所有的参数
  // @Get()
  // findAll(@Query() query: any) {
  //   console.log(query);
  //   return {
  //     code: 200,
  //     message: query,
  //   };
  // }

  // //动态路由
  // @Get(':id')
  // @HttpCode(200) // 设置响应状态码
  // findId(@Param('id') id: string,@Headers() headers) {    
  //   return {
  //     code:200,
  //     id: id,
  //     headers: headers,
  //   };
  // }

  // @Get('code')
  // createCaptcha(@Req() req, @Res() res, @Session() session) {
  //   const captcha = svgCaptcha.create({
  //     size: 4,//生成几个验证码
  //     fontSize: 50, //文字大小
  //     width: 100,  //宽度
  //     height: 34,  //高度
  //     background: '#cc9966',  //背景颜色
  //   })
  //   console.log("验证码", captcha.text)
  //   session.code = captcha.text //存储验证码记录到session
  //   res.type('image/svg+xml')
  //   res.send(captcha.data)
  // }

  // @Post('create')
  // createUser(@Body() Body, @Session() session) {
  //   console.log(Body, session.code);
  //   if (session.code.toLocaleLowerCase() === Body?.code?.toLocaleLowerCase()) {
  //     return {
  //       code: 200,
  //       message: '验证码正确'
  //     }
  //   } else {
  //     return {
  //       code: 200,
  //       message: '验证码错误'
  //     }
  //   }

  // }

  //  //管道-转换参数类型
  // @Get(':id')
  // findId(@Param('id', ParseIntPipe) id: string) {    
  //   console.log("type id=====", typeof id);
  //   return {code:200};
  // }

  //  //管道-验证DTO,使用全局验证管道 
  // createUserDto是一个DTO类，作用是定义数据的正确格式
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  //设置接口描述
  @Get(':id')
  @ApiParam({name: 'id', description: '用户id',required: true,type: 'number'})
  findId(@Param('id') id: string) {    
    return {
      code:200,
      id: id,
    };
  }
}
