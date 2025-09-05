import { Injectable } from '@nestjs/common';
import {AuthPayLoadDto} from "../dto/auth.dto";
import {JwtService} from "@nestjs/jwt";
const fakeUser =[
    {
        id: 1,
        username: 'tuyenne',
        password: '1'
    },
    {
        id: 2,
        username: 'tuyenne',
        password: '2'
    }
]
@Injectable()
export class AuthService {
    constructor(private jwtService : JwtService) {
    }
    validateUser({username,password}: AuthPayLoadDto){
        const findUser = fakeUser.find((user) => user.username === username)
        if(!findUser) return null;
        if(password === findUser.password)
        {
            const {password, ...user} = findUser
            return this.jwtService.sign(user)
        }
    }
}
