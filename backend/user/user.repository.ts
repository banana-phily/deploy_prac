
import { User } from '../../types';
import { supabase } from '../supabase';

export class UserRepository {
  private TABLE = 'users';

  // Mock 전용 헬퍼 메서드
  private getMockData(): User[] {
    const data = localStorage.getItem(`mock_db_${this.TABLE}`);
    return data ? JSON.parse(data) : [];
  }

  private saveMockData(data: User[]) {
    localStorage.setItem(`mock_db_${this.TABLE}`, JSON.stringify(data));
  }

  async save(user: User): Promise<User> {
    console.log('Saving user:', user);
    console.log('Supabase available:', !!supabase);
    if (supabase) {
      const { data, error } = await supabase
        .from(this.TABLE)
        .insert([user])
        .select()
        .single();
      console.log('Supabase insert result:', { data, error });
      if (error) {
        console.error('Supabase insert error:', error);
        throw error;
      }
      return data as User;
    } else {
      const data = this.getMockData();
      data.push(user);
      this.saveMockData(data);
      return user;
    }
  }

  async findByUsername(username: string): Promise<User | undefined> {
    console.log('Finding user by username:', username);
    console.log('Supabase available:', !!supabase);
    if (supabase) {
      const { data, error } = await supabase
        .from(this.TABLE)
        .select('*')
        .eq('username', username)
        .maybeSingle();
      console.log('Supabase select result:', { data, error });
      if (error && error.code !== 'PGRST116') {
        console.error('Supabase select error:', error);
        throw error;
      }
      return data || undefined;
    } else {
      return this.getMockData().find(u => u.username === username);
    }
  }

  async findById(id: string): Promise<User | undefined> {
    if (supabase) {
      const { data, error } = await supabase
        .from(this.TABLE)
        .select('*')
        .eq('id', id)
        .maybeSingle();
      if (error) throw error;
      return data || undefined;
    } else {
      return this.getMockData().find(u => u.id === id);
    }
  }
}

export const userRepository = new UserRepository();
