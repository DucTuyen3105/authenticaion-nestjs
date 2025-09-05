import {Body, Controller, Get, HttpException, Post, Req, Request, UseGuards} from '@nestjs/common';
import {AuthPayLoadDto} from "../dto/auth.dto";
import {AuthService} from "./auth.service";
import {AuthGuard} from "@nestjs/passport";
import {LocalGuard} from "../guards/local.guard";
import {Request} from 'express'
import {JwtAuthGuard} from "../guards/jwt.guard";
@Controller('auth')
export class AuthController {
    constructor(private authService : AuthService) {
    }
    @Post('login')
    @UseGuards(LocalGuard)
    login(@Body() authPayLoadDto : AuthPayLoadDto)
    {
        const user =  this.authService.validateUser(authPayLoadDto)
        return user
    }
    @Get('status')
    @UseGuards(JwtAuthGuard)
    status(@Req() req : Request )
    {

    }
    @Get('demo')
    demo()
    {
    }
}
