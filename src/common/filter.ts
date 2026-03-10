import {ExceptionFilter,Catch,ArgumentsHost,HttpException} from '@nestjs/common'
import {Request,Response} from 'express'

@Catch(HttpException)
export class HttpFilter implements ExceptionFilter{
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp()
        const response = ctx.getResponse<Response>()
        const request = ctx.getRequest<Request>()
        const status = exception.getStatus()
        const message = exception.message
        response.status(status).json({
            statusCode: status,
            message: "使用了异常拦截器",
            timestamp: new Date().toLocaleDateString(),
        })
    }
}