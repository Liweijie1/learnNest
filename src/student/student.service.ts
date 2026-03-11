import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Repository, Like } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';
import { Tags } from './entities/tags.entity';
@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student) private readonly student: Repository<Student>,
    @InjectRepository(Tags) private readonly tag: Repository<Tags>
  ) { }


//通过前端传入的studentId 查到当前id 的用户信息，然后拿到前端传入的tags [tag1,tag2,tag3]
// 进行遍历 给tag实例进行赋值 然后调用保存方法添加tag 添加完之后 通过 tagList 保存该tag类
// 最后把tagList 赋给 student类的tags属性 然后重新调用save 进行更新
 
  async addTags (params:{tags:string[],studentId:number}) {
    const studentInfo = await this.student.findOne({where:{id:params.studentId}})
    const tagList:Tags[] = []
    for (let i = 0;i<params.tags.length;i++) {
       let T =  new Tags()
       T.tags = params.tags[i];
       await this.tag.save(T)
       tagList.push(T)
    }
    studentInfo!.tags = tagList;
    console.log(studentInfo,1)
    return this.student.save(studentInfo!)
  }

  create(createStudentDto: CreateStudentDto) {
    const data = new Student()
    data.name = createStudentDto.name
    data.desc = createStudentDto.desc
    console.log("data.name===", data.name);

    return this.student.save(data)
  }

  async findAll(query: { keyWord: string, page: number, pageSize: number }) {

    // return await this.student.find({
    //   where: {
    //     name: Like(`%${query.keyWord}%`)
    //   },
    // })

    // 1. 查询当前页的数据列表
    const data = await this.student.find({
      relations: ["tags"],  // 预加载 tags 关系数据
      // 查询条件：姓名模糊匹配
      where: {
        name: Like(`%${query.keyWord}%`) // 使用 Like 操作符实现模糊查询，%表示任意字符
      },

      // 排序规则：按 id 降序排列（最新的数据排在前面）
      order: {
        id: "DESC"  // DESC 表示降序，ASC 表示升序
      },

      // 分页：跳过前面的数据
      skip: (query.page - 1) * query.pageSize,  // 计算要跳过的条数，比如第2页每页10条，就跳过10条

      // 分页：取多少条数据
      take: query.pageSize  // 每页显示的条数
    });

    // 2. 查询满足条件的总记录数（用于前端分页组件计算总页数）
    const total = await this.student.count({
      // 统计条件必须和查询数据的条件保持一致
      where: {
        name: Like(`%${query.keyWord}%`)  // 同样按关键词模糊匹配
      }
    });

    // 3. 返回分页后的数据和总数
    return {
      data,   // 当前页的数据列表
      total   // 符合条件的总记录数
    };
  }

  update(id: number, UpdateStudentDto: UpdateStudentDto) {
    return this.student.update(id, UpdateStudentDto)
  }

  remove(id: number) {
    return this.student.delete(id)
  }
}