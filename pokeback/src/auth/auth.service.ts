/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */

/* eslint-disable @typescript-eslint/require-await */

/* eslint-disable prettier/prettier */
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { access } from 'fs';

@Injectable()
export class AuthService {
            constructor(private readonly usersService: UserService, private jwtService: JwtService) {
            } {}

            async signIn(username: string, pass: string): Promise<any> {
                        const user = await this.usersService.findByEmail(username),
                        if (!bycrpcpt.compare(user?.password, pass)) {
                                    throw new UnauthorizedException();
                        }
                        const payload = { sub:user?.id, username: user?.email };
                        return{
                                    access_token: await this.jwtService.signAsync(payload),
                        };
            }
}


