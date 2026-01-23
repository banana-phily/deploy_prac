
import { Credential } from '../../types';
import { credentialRepository } from './credential.repository';

export class CredentialService {
  async create(payload: Omit<Credential, 'id' | 'created_at'>): Promise<Credential | { error: string }> {
    const existingNickname = await credentialRepository.findOneByNickname(payload.user_id, payload.nickname);
    if (existingNickname) {
      return { error: 'NICKNAME_ALREADY_EXISTS' };
    }

    const existingUrl = await credentialRepository.findOneByUrl(payload.user_id, payload.url);
    if (existingUrl) {
      return { error: 'URL_ALREADY_EXISTS' };
    }

    const newCredential: Credential = {
      ...payload,
      id: `c_${Math.random().toString(36).substr(2, 9)}`,
      created_at: new Date().toISOString(),
    };
    
    return await credentialRepository.save(newCredential);
  }

  async search(userId: string, query: string): Promise<Credential[]> {
    if (!query.trim()) {
      return await credentialRepository.findByUserId(userId);
    }
    return await credentialRepository.findByQuery(userId, query);
  }

  async remove(id: string): Promise<boolean> {
    // repository.delete -> repository.remove
    return await credentialRepository.remove(id);
  }
}

export const credentialService = new CredentialService();
