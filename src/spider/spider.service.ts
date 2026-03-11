import { Injectable } from '@nestjs/common';
import { CreateSpiderDto } from './dto/create-spider.dto';
import { UpdateSpiderDto } from './dto/update-spider.dto';
import axios from 'axios';        // 用于发送 HTTP 请求
import * as cheerio from 'cheerio'; // 用于解析 HTML，类似 jQuery 的语法
import * as fs from 'fs';          // 文件系统模块，用于文件操作
import * as path from 'path';      // 路径处理模块

/**
 * 爬虫服务类
 * 负责爬取网页图片并保存到本地
 */
@Injectable()  // 标记该类为可注入的服务，可以在模块中依赖注入
export class SpiderService {

  /**
   * 将图片 URL 数组中的图片下载并保存到本地
   * @param urls - 图片的 URL 地址数组
   */
  writeFile(urls: string[]) {
    urls.forEach(async (url: string) => {
      // 使用 axios 发送 GET 请求，获取图片的二进制数据
      const buffer = await axios.get(url, { responseType: 'arraybuffer' }).then(res => res.data);
      
      // 创建可写流，用于写入文件
      // process.cwd() 获取当前工作目录
      // 文件名使用当前时间戳，确保唯一性
      const ws = fs.createWriteStream(
        path.join(process.cwd(), "uploads/spiderImages/" + new Date().getTime() + ".jpg")
      );
      
      // 将图片数据写入文件
      ws.write(buffer);
    });
  }

  /**
   * 执行爬虫任务
   * 从网页中提取图片链接并下载
   * @returns 爬取状态信息
   */
  findAll() {
    /**
     * 定义异步函数：获取动漫图片
     * 使用函数表达式是为了内部可以使用 await
     */
    const getCosPlay = async () => {
      const urls: string[] = [];  // 存储提取到的图片 URL
      
      // 如果报错，可以尝试手动登录这个网站看看这个网站是否可以访问
      // 发送 GET 请求获取网页 HTML 内容
      const body = await axios.get('https://acg.gamersky.com/pic/').then(res => res.data);
      
      // 使用 cheerio 加载 HTML，便于解析 DOM 元素
      const $ = cheerio.load(body);
      
      // 输出获取到的图片数量
      console.log("获取到的网页图片数量", $('.SJBZ a img').length);
      
      // 遍历所有匹配选择器的 img 元素
      // 选择器 '.pic a img' 表示：找到 class 为 pic 的元素下的 a 标签内的 img 标签
      $('.pic a img').each((i, elem) => {
        const url = $(elem).attr('src');  // 获取 img 标签的 src 属性（图片地址）
        urls.push(url!);  // 将图片 URL 添加到数组，使用 ! 断言确保不为空
      });
      
      console.log("获取到的图片链接", urls);  // 输出提取到的所有图片链接
      
      this.writeFile(urls);  // 调用 writeFile 方法下载所有图片
      
      console.log("图片下载完成");  // 输出下载完成提示
    };
    
    getCosPlay();  // 执行爬虫函数
    return `爬取成功`;  // 返回爬取状态
  }
}