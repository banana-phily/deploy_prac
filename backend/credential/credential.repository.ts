
import { Credential } from '../../types';
import { supabase } from '../supabase';

export class CredentialRepository {
  private TABLE = 'credentials';

  private getMockData(): Credential[] {
    const data = localStorage.getItem(`mock_db_${this.TABLE}`);
    return data ? JSON.parse(data) : [];
  }

  private saveMockData(data: Credential[]) {
    localStorage.setItem(`mock_db_${this.TABLE}`, JSON.stringify(data));
  }

  async save(credential: Credential): Promise<Credential> {
    if (supabase) {
      const { data, error } = await supabase
        .from(this.TABLE)
        .insert([credential])
        .select()
        .single();
      if (error) throw error;
      return data as Credential;
    } else {
      const data = this.getMockData();
      data.push(credential);
      this.saveMockData(data);
      return credential;
    }
  }

  async findByUserId(userId: string): Promise<Credential[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from(this.TABLE)
        .select('*')
        .eq('user_id', userId);
      if (error) throw error;
      return data || [];
    } else {
      return this.getMockData().filter(c => String(c.user_id) === String(userId));
    }
  }

  async findByQuery(userId: string, query: string): Promise<Credential[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from(this.TABLE)
        .select('*')
        .eq('user_id', userId)
        .or(`url.ilike.%${query}%,nickname.ilike.%${query}%`);
      if (error) throw error;
      return data || [];
    } else {
      const search = query.toLowerCase();
      return this.getMockData().filter(c => 
        String(c.user_id) === String(userId) && 
        (c.url.toLowerCase().includes(search) || c.nickname.toLowerCase().includes(search))
      );
    }
  }

  async findOneByNickname(userId: string, nickname: string): Promise<Credential | undefined> {
    if (supabase) {
      const { data, error } = await supabase
        .from(this.TABLE)
        .select('*')
        .eq('user_id', userId)
        .ilike('nickname', nickname)
        .maybeSingle();
      if (error) throw error;
      return data || undefined;
    } else {
      return this.getMockData().find(c => 
        String(c.user_id) === String(userId) && c.nickname.toLowerCase() === nickname.toLowerCase()
      );
    }
  }

  async findOneByUrl(userId: string, url: string): Promise<Credential | undefined> {
    if (supabase) {
      const { data, error } = await supabase
        .from(this.TABLE)
        .select('*')
        .eq('user_id', userId)
        .ilike('url', url)
        .maybeSingle();
      if (error) throw error;
      return data || undefined;
    } else {
      return this.getMockData().find(c => 
        String(c.user_id) === String(userId) && c.url.toLowerCase() === url.toLowerCase()
      );
    }
  }

  async remove(id: string): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from(this.TABLE)
        .delete()
        .eq('id', id);
      return !error;
    } else {
      const data = this.getMockData();
      // 혹시 모를 타입 불일치를 대비해 String()으로 감싸서 비교합니다.
      const filtered = data.filter(c => String(c.id) !== String(id));
      
      if (data.length === filtered.length) {
        return false; // 삭제할 대상을 찾지 못한 경우
      }
      
      this.saveMockData(filtered);
      return true;
    }
  }
}

export const credentialRepository = new CredentialRepository();
