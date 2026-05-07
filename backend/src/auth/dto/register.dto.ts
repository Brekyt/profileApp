import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Некорректный email' })
  email!: string;

  @IsString()
  @MinLength(6, { message: 'Пароль минимум 6 символов' })
  password!: string;

  @IsString()
  @IsNotEmpty({ message: 'Имя обязательно' })
  firstName!: string;

  @IsString()
  @IsNotEmpty({ message: 'Фамилия обязательна' })
  lastName!: string;
}
