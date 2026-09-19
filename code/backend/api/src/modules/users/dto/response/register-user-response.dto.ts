export class RegisterUserResponseDto {
    message: string;

    constructor(partial: Partial<RegisterUserResponseDto>) {
        Object.assign(this, partial);
    }
}