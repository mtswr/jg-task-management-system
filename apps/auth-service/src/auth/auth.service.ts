import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.usersService.findOneByEmail(email);
        if (user && (await bcrypt.compare(pass, user.password))) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }

    async login(user: any) {
        const payload = { username: user.username, sub: user.id, email: user.email };
        return {
            access_token: this.jwtService.sign(payload),
            refresh_token: this.jwtService.sign(payload, { expiresIn: '7d' }),
            user: user,
        };
    }

    async register(userDto: any) {
        const existingEmail = await this.usersService.findOneByEmail(userDto.email);
        if (existingEmail) {
            return { status: 400, error: 'Email already exists' };
        }

        const existingUsername = await this.usersService.findOne(userDto.username);
        if (existingUsername) {
            return { status: 400, error: 'Username already exists' };
        }

        try {
            const user = await this.usersService.create(userDto);
            const result = await this.login(user);
            return result;
        } catch (error) {
            console.error('AuthService: Error during registration', error);
            return { status: 500, error: 'Internal server error during registration' };
        }
    }

    async refresh(refreshToken: string) {
        try {
            const payload = this.jwtService.verify(refreshToken);
            const user = await this.usersService.findOne(payload.username);
            if (!user) {
                throw new UnauthorizedException('User not found');
            }
            return this.login(user);
        } catch (e) {
            throw new UnauthorizedException('Invalid refresh token');
        }
    }

    async findAllUsers() {
        return this.usersService.findAll();
    }
}
