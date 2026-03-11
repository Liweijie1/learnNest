import { Injectable } from '@nestjs/common';

@Injectable()
export class GuardService {
    constructor() {}

    getHello(): string {
        return 'Hello from GuardService';
    }
}
