import { Controller, Get, Post, Req, Param, Query, Header, HttpCode, Redirect, Res } from '@nestjs/common';
import type { HttpRedirectResponse } from '@nestjs/common';
import type { Request, Response } from 'express';
import { UsersService } from './users.service';

@Controller('/api/users')
export class UsersController {
    constructor(private userService: UsersService){}

    @Get('/set-cookie')
    setCookie(@Query() name: string, @Res() response: Response){
        response.cookie('name', name)
        response.status(200).send('Success Set Cookie')
    }

    @Get('/get-cookie')
    getCookie(@Req() request: Request) : string{
        return request.cookies['name'];
    }

    @Get('/health')
    get(): string{
        return 'GET';
    }

    @Post('')
    post(): string{
        return 'POST';
    }

    // @Get('/:id')
    // getId(@Req() request: Request): string{
    //     return `GET ${request.params.id}`
    // }
    @Get('/test/:id')
    getId(@Param('id') id: string): string{
        return `GET ${id}`
    }

    @Get('/sapa')
    async getNama(@Query('name') name: string): Promise<string>{
        return this.userService.sayHellow(name)
    }

    @Get('/sampel-res')
    @Header('Content-Type', 'application/json')
    @HttpCode(200)
    sampelres(): Record<string,string>{
        return {
            data: 'Hellow World'
        }
    }

    @Get('/redirect')
    @Redirect()
    redirect(): HttpRedirectResponse{
        return{
            url: '/api/users/sampel-res',
            statusCode: 301,
        }
    }
}
