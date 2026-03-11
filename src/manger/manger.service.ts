import { Injectable } from '@nestjs/common';
import { CreateMangerDto, transferMoneyDto } from './dto/create-manger.dto';
import { UpdateMangerDto } from './dto/update-manger.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Manger } from './entities/manger.entity';

@Injectable()
export class MangerService {

  constructor(
    @InjectRepository(Manger) private money: Repository<Manger>,
  ) { }

  create(createMangerDto: CreateMangerDto) {
    return 'This action adds a new manger';
  }
  async transferMoney(transferMoneyDto: transferMoneyDto) {
    console.log("transferMoneyDto==", transferMoneyDto);

    try {
      return this.money.manager.transaction(async manager => {
        // 查询出发起人和接收人的数据
        let from = await this.money.findOne({ where: { id: transferMoneyDto.fromId } })
        let to = await this.money.findOne({ where: { id: transferMoneyDto.toId } })
        console.log(from!.money >= transferMoneyDto.money)
        if (from!.money >= transferMoneyDto.money) {
          manager.save(Manger, { id: transferMoneyDto.fromId, money: from!.money - transferMoneyDto.money })
          manager.save(Manger, { id: transferMoneyDto.toId, money: to!.money + transferMoneyDto.money })
          return {
            message: "转账成功"
          }
        } else {
          return {
            message: "转账失败 余额不足"
          }
        }
      })
    } catch (error) {
      throw new Error(error);
    }
  }

  findAll() {
    return `This action returns all manger`;
  }

  findOne(id: number) {
    return `This action returns a #${id} manger`;
  }

  update(id: number, updateMangerDto: UpdateMangerDto) {
    return `This action updates a #${id} manger`;
  }

  remove(id: number) {
    return `This action removes a #${id} manger`;
  }
}
