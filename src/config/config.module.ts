import { Module, Global, DynamicModule } from '@nestjs/common';

interface Options {
    path: string;
}

@Global() //将模块注册成全局的
@Module({
//     providers: [
//         {
//             provide: "Config",
//             useValue: {
//                 baseUrl: "/api"
//             }
//         }
//     ],
//     exports: ["Config"]
})
export class ConfigModule {
    static forRoot(options: Options): DynamicModule {
        return {
            module: ConfigModule,
            providers: [
                {
                    provide: "Config",
                    useValue: {
                        baseUrl: "/api" + options.path
                    }
                }
            ],
            exports: ["Config"]
        }
    }
}