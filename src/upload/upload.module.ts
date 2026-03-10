import { Module } from '@nestjs/common';
import { UploadService } from './upload.service';
import { UploadController } from './upload.controller';
import { MulterModule } from '@nestjs/platform-express'; // 导入 Multer 模块，用于处理文件上传
import { diskStorage } from 'multer'; // 导入 diskStorage，用于配置文件的磁盘存储
import { extname, join } from 'path'; // 导入 path 模块的方法，用于处理文件路径和扩展名

@Module({
  imports: [
    // 注册 Multer 模块，配置文件上传选项
    MulterModule.register({
      // 配置文件的存储方式为磁盘存储
      storage: diskStorage({
        // 设置文件存储的目标目录：根目录下uploads文件夹的 images 文件夹
        destination: join(process.cwd(), 'uploads/images'),
        
        // 自定义文件名生成函数
        filename(_, file, callback) {
          // 原代码：使用时间戳作为文件名，保留原文件扩展名
          const fileName = `${Date.now()}${extname(file.originalname)}`;
          
          // 回调函数：第一个参数为错误对象（null表示无错误），第二个参数为生成的文件名
          return callback(null, fileName);
        }
      }),
    }),
  ],
  controllers: [UploadController], // 注册 UploadController 控制器
  providers: [UploadService], // 注册 UploadService 服务提供者
})
export class UploadModule { } // 导出 UploadModule 模块