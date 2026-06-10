import { bcryptAdapter, envs, JwtService } from "../../config";
import { UserModel } from "../../data";
import {
  CustomError,
  LoginUserDto,
  RegisterUserDto,
  UserEntity,
} from "../../domain";
import { EmailService } from "./email.service";

export class AuthService {
  // DI
  constructor(private readonly emailService: EmailService) {}

  public async registerUser(registerUserDto: RegisterUserDto) {
    const existUser = await UserModel.findOne({
      email: registerUserDto.email,
    });
    if (existUser) throw CustomError.badRequest("Email already exist");

    try {
      const user = new UserModel({
        ...registerUserDto,
        password: bcryptAdapter.hash(registerUserDto.password),
      });

      await user.save();

      const token = await JwtService.generateToken({ id: user.id });
      if (!token)
        throw CustomError.internalServerError("Error generating token");

      await this.sendEmailValidationLink(user.email);

      const { password, ...userEntity } = UserEntity.fromObject(user);
      return { user: userEntity, token: token };
    } catch (error) {
      throw CustomError.internalServerError(`${error}`);
    }
  }

  public async loginUser(loginUserDto: LoginUserDto) {
    try {
      const user = await UserModel.findOne({
        email: loginUserDto.email,
      });
      if (!user) throw CustomError.badRequest("Email or password invalid");

      const isMatch = bcryptAdapter.compare(
        loginUserDto.password,
        user.password,
      );
      if (!isMatch) throw CustomError.badRequest("Email or password invalid");

      const { password, ...userEntity } = UserEntity.fromObject(user);

      const token = await JwtService.generateToken({ id: userEntity.id });
      if (!token)
        throw CustomError.internalServerError("Error generating token");

      return { user: userEntity, token: token };
    } catch (error) {
      throw CustomError.internalServerError(`${error}`);
    }
  }

  private async sendEmailValidationLink(email: string) {
    const token = await JwtService.generateToken({ email });
    if (!token) throw CustomError.internalServerError("Error generating token");

    const link = `${envs.WEBSITE_URL}/api/auth/validate-email/${token}`;

    const html = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f9f9f9; padding: 20px; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <div style="background-color: #4f46e5; padding: 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px;">Welcome!</h1>
          </div>
          <div style="padding: 40px; text-align: center;">
            <h2 style="color: #1f2937; margin-top: 0;">Validate your email address</h2>
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
              Thanks for signing up for <strong>JWT Secure Identity Service</strong>. 
              To complete your registration and start using our services, please click the button below.
            </p>
            <div style="margin-top: 35px;">
              <a href="${link}" style="background-color: #4f46e5; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 16px; display: inline-block;">
                Verify Email Address
              </a>
            </div>
            <p style="color: #9ca3af; font-size: 14px; margin-top: 35px;">
              If you didn't create an account, you can safely ignore this email.
            </p>
          </div>
          <div style="background-color: #f3f4f6; padding: 20px; text-align: center; color: #6b7280; font-size: 12px;">
            &copy; ${new Date().getFullYear()} JWT Secure Identity Service. All rights reserved.
          </div>
        </div>
      </div>
    `;

    const isSent = await this.emailService.sendEmail({
      to: email,
      subject: "Validate your email",
      htmlBody: html,
    });
    if (!isSent) throw CustomError.internalServerError("Error sending email");
    return true;
  }

  public async validateEmail(token: string) {
    const payload = await JwtService.validateToken<{ email: string }>(token);
    if (!payload) throw CustomError.unauthorized("Invalid token");
    const { email } = payload;
    if (!email) throw CustomError.internalServerError("Invalid token payload");

    const user = await UserModel.findOneAndUpdate(
      { email, emailValidated: false },
      { emailValidated: true },
      { returnDocument: "after" },
    );
    if (!user)
      throw CustomError.badRequest("Email already validated or user not found");

    return true;
  }
}
