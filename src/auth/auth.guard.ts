/*import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt/dist/jwt.service';
import { jwtConstants } from './constants/jwt.constant';
import { Request } from "express";

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(
    private readonly jwtService: JwtService
  ){

  }

  // canActivate(
  //   context: ExecutionContext,
  // ): boolean | Promise<boolean> | Observable<boolean> {
  //   return true;
  // }


  async canActivate(context:ExecutionContext):Promise<boolean>{
    const request = context.switchToHttp().getRequest();


    const token = this.extractTokenFromHeader(request);

    if(!token){
      throw new UnauthorizedException();
    }

    try {
      const payload = await this.jwtService.verifyAsync(token,{
        secret:jwtConstants.secret
      })
      request['user'] = payload;
    } catch (error) {
      throw new UnauthorizedException();
    }
    return true
  }


  private extractTokenFromHeader(request:Request){
    const [type, token] = request.headers.authorization.split(" ")??[]

    return type == "Bearer"?token:undefined
  }
}
*/
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt'; // Importación limpia
import { jwtConstants } from './constants/jwt.constant';
import { Request } from "express";

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(
    private readonly jwtService: JwtService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('No se encontró un token');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: jwtConstants.secret
      });
      // Adjuntamos el payload al objeto request para usarlo en los controladores
      request['user'] = payload;
    } catch (error) {
      throw new UnauthorizedException('Token inválido o expirado');
    }
    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    // El "?" evita que la app truene si no viene el header
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}