import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

    sayHellow(name: string): string{
        return `Hallow, ${name}`
    }
}
