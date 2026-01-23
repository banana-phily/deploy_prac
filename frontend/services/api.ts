
import { userController } from '../../backend/user/user.controller';
import { credentialController } from '../../backend/credential/credential.controller';
import { Credential } from '../../types';

export const api = {
  auth: {
    login: (username: string, password: string) => userController.login({ username, password }),
    signup: (username: string, password: string) => userController.signup({ username, password }),
  },
  credential: {
    add: (payload: Omit<Credential, 'id' | 'created_at'>) => credentialController.add(payload),
    search: (userId: string, q: string) => credentialController.search({ userId, q }),
    // 객체 { id } 대신 id 문자열을 직접 전달
    remove: (id: string) => credentialController.remove(id),
  }
};
