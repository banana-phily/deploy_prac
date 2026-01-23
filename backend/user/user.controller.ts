
import { userService } from './user.service';

export class UserController {
  async signup(body: any) {
    try {
      return await userService.register(body.username, body.password);
    } catch (e) {
      console.error(e);
      return { error: 'INTERNAL_SERVER_ERROR' };
    }
  }

  async login(body: any) {
    try {
      return await userService.validateUser(body.username, body.password);
    } catch (e) {
      console.error(e);
      return null;
    }
  }
}

export const userController = new UserController();
