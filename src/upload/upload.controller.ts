import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, Res } from '@nestjs/common';
import { UploadService } from './upload.service';
import { FileInterceptor } from '@nestjs/platform-express'; // 导入文件拦截器，用于处理文件上传
import type { Response } from 'express'
import { join } from 'path'
import { zip } from 'compressing'

@Controller('upload') // 控制器装饰器，定义路由前缀为 '/upload'
export class UploadController {
  constructor(private readonly uploadService: UploadService) { } // 依赖注入 UploadService

  @Post('album') // 处理 POST 请求，路由为 '/upload/album'
  @UseInterceptors(FileInterceptor('file')) // 使用文件拦截器，拦截名称为 'file' 的文件上传字段
  upload(@UploadedFile() file) { // @UploadedFile() 装饰器用于获取上传的文件对象
    console.log("file", file); // 在控制台打印文件信息，包括文件名、大小、类型等
    return '上传成功'; // 返回上传成功的消息给客户端
  }

  @Get('export') // 处理 GET 请求，路由为 '/upload/export'
  downLoad(@Res() res: Response) { // @Res() 装饰器获取原生响应对象，用于发送文件
    // 构建文件的完整路径
    // process.cwd() 获取当前工作目录（项目根目录）
    // 拼接路径：项目根目录/uploads/images/1773027563412.jpg
    const url = join(process.cwd(), 'uploads/images/1773027563412.jpg');

    // 使用 Express 的 download 方法发送文件给客户端
    // 这会触发浏览器下载文件，而不是在浏览器中打开
    res.download(url);
  }

  @Get('stream') // 处理 GET 请求，路由为 '/upload/stream'
  async down(@Res() res: Response) {
    // 构建要打包的图片文件的完整路径
    // process.cwd() 获取当前工作目录（项目根目录）
    // 拼接路径：项目根目录/uploads/images/1773027563412.jpg
    const url = join(process.cwd(), 'uploads/images/1773027563412.jpg');

    // 创建一个新的 ZIP 流对象
    // 用于将文件实时压缩成 ZIP 格式并流式输出
    const tarStream = new zip.Stream();

    // 将图片文件添加到 ZIP 流中
    // await 确保文件添加完成后再继续执行
    await tarStream.addEntry(url);

    // 设置响应头，告诉浏览器这是一个二进制文件流
    res.setHeader('Content-Type', 'application/octet-stream');

    // 设置响应头，告诉浏览器以附件形式下载文件
    // attachment 表示强制下载
    // filename=huangquan 指定下载的文件名
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=huangquan`,
    );

    // 将 ZIP 流通过管道连接到响应对象
    // 实现边压缩边传输的流式下载
    tarStream.pipe(res);
  }
}