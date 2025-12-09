import { Body, Controller, Inject, Post, Get, UseGuards, RequestTimeoutException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiTags } from '@nestjs/swagger';
import { catchError, lastValueFrom, timeout, TimeoutError } from 'rxjs';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
    constructor(@Inject('AUTH_SERVICE') private client: ClientProxy) { }

    @Post('register')
    async register(@Body() dto: RegisterDto) {
        return lastValueFrom(
            this.client.send('auth.register', dto).pipe(
                timeout(5000),
                catchError(err => {
                    if (err instanceof TimeoutError) {
                        throw new RequestTimeoutException('Auth service timed out');
                    }
                    throw err;
                })
            )
        );
    }

    @Post('login')
    async login(@Body() dto: LoginDto) {
        return lastValueFrom(
            this.client.send('auth.login', dto).pipe(
                timeout(5000),
                catchError(err => {
                    if (err instanceof TimeoutError) {
                        throw new RequestTimeoutException('Auth service timed out');
                    }
                    throw err;
                })
            )
        );
    }

    @Post('refresh')
    async refresh(@Body() dto: RefreshTokenDto) {
        return lastValueFrom(
            this.client.send('auth.refresh', dto).pipe(
                timeout(5000),
                catchError(err => {
                    if (err instanceof TimeoutError) {
                        throw new RequestTimeoutException('Auth service timed out');
                    }
                    throw err;
                })
            )
        );
    }

    @Get('users')
    @UseGuards(JwtAuthGuard)
    async findAllUsers() {
        return lastValueFrom(
            this.client.send('auth.findAllUsers', {}).pipe(
                timeout(5000),
                catchError(err => {
                    if (err instanceof TimeoutError) {
                        throw new RequestTimeoutException('Auth service timed out');
                    }
                    throw err;
                })
            )
        );
    }
}
