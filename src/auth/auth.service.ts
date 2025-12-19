import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';

import * as bcryptjs from "bcryptjs"
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {

    constructor(private readonly userService:UsersService,
        private readonly jwtService:JwtService
    ){}

    async register({password, email, name}:RegisterDto){
        const user = await this.userService.findOneByEmail(email)

        if(user){
            throw new BadRequestException('El usuario ya existe.');
        }

        const hashedPassword = await bcryptjs.hash(password,10);

        await this.userService.create({
            name,
            email,
            password: hashedPassword
        });

        return{
            message: "Ya se ha creado el usuario exitosamente."
        }
    }



    async login({email, password}:LoginDto){
        const user = await this.userService.findOneByEmail(email)

        if(!user){
            throw new BadRequestException('Usuario no encontrado')
        }

        const isPasswordValid = await bcryptjs.compare(password, user.password);

        if(!isPasswordValid){
            throw new BadRequestException('Contraseña incorrecta')
        }

        const payload = {email:user.email}

        const token = await this.jwtService.signAsync(payload);

        return{
            token: token,
            email:user.email
        }
    }
}
