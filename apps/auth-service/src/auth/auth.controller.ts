import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AuthService } from './auth.service';

@Controller()
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @MessagePattern('auth.register')
    register(@Payload() dto: any) {
        return this.authService.register(dto);
    }

    @MessagePattern('auth.login')
    async login(@Payload() dto: any) {
        const validUser = await this.authService.validateUser(dto.email, dto.password);
        if (!validUser) {
            return { error: 'Invalid credentials' };
        }
        return this.authService.login(validUser);
    }

    @MessagePattern('auth.refresh')
    refresh(@Payload() dto: any) {
        return this.authService.refresh(dto.refresh_token);
    }

    @MessagePattern('auth.findAllUsers')
    findAllUsers() {
        return this.authService.findAllUsers();
    }
}
