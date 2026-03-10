import { Injectable } from '@nestjs/common';
import { CreateSpiderDto } from './dto/create-spider.dto';
import { UpdateSpiderDto } from './dto/update-spider.dto';
import axios from 'axios';
import * as cheerio from 'cheerio';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class SpiderService {
  findAll() {
    const getCosPlay=async ()=>{
      const body = await axios.get('https://acg.gamersky.com/pic/').then(res=>res.data)
      console.log(body);
      
    }
    getCosPlay();
    return `This action returns all spider`;
  }
}
