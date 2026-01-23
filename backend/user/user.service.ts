
import { User } from '../../types';
import { userRepository } from './user.repository';

export class UserService {
  async register(username: string, password: string): Promise<User | { error: string }> {
    // 중복 사용자 확인
    const existing = await userRepository.findByUsername(username);
    if (existing) {
      return { error: 'USER_ALREADY_EXISTS' };
    }

    const newUser: User = {
      id: `u_${Math.random().toString(36).substr(2, 9)}`,
      username,
      password, // 실제 환경에서는 bcrypt 등으로 해싱 필수
      created_at: new Date().toISOString(),
    };
    
    return await userRepository.save(newUser);
  }

  async validateUser(username: string, password: string): Promise<User | null> {
    const user = await userRepository.findByUsername(username);
    if (user && user.password === password) {
      // 보안을 위해 비밀번호 제외하고 반환하는 것이 좋음
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword as User;
    }
    return null;
  }
}

export const userService = new UserService();
