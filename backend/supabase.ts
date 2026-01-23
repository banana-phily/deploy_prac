
import { createClient } from '@supabase/supabase-js';

// 환경 변수에서 URL과 Key를 가져옵니다.
// 실제 환경에서는 .env 파일이나 플랫폼 설정에서 주입됩니다.
const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || '';

console.log('SUPABASE_URL:', SUPABASE_URL);
console.log('SUPABASE_ANON_KEY:', SUPABASE_ANON_KEY ? 'Set' : 'Not set');

// 클라이언트가 유효한지 확인 (설정이 없으면 null 반환)
export const supabase = (SUPABASE_URL && SUPABASE_ANON_KEY) 
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) 
  : null;

console.log('Supabase client:', supabase ? 'Created' : 'Null');
