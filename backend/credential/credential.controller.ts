
import { credentialService } from './credential.service';

export class CredentialController {
  async add(body: any) {
    return await credentialService.create(body);
  }

  async search(params: { userId: string, q: string }) {
    return await credentialService.search(params.userId, params.q);
  }

  // body: { id: string } 대신 id: string으로 직접 수신
  async remove(id: string) {
    return await credentialService.remove(id);
  }
}

export const credentialController = new CredentialController();
