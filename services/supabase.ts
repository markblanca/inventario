
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://dklufpilpfpoiikxkqds.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRrbHVmcGlscGZwb2lpa3hrcWRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxMzQ0MTcsImV4cCI6MjA4NTcxMDQxN30.e9vHeIpHofsUkq6JaiUVKpj5KIYsJ5xJ_A8utpmqbwM';

export const supabase = createClient(supabaseUrl, supabaseKey);

export const syncData = {
  getProducts: async (syncId: string) => {
    const { data } = await supabase.from('products').select('*').eq('sync_id', syncId);
    return data || [];
  },
  upsertProduct: async (product: any, syncId: string) => {
    await supabase.from('products').upsert({ ...product, sync_id: syncId });
  },
  getServices: async (syncId: string) => {
    const { data } = await supabase.from('services').select('*').eq('sync_id', syncId);
    return data || [];
  },
  upsertService: async (service: any, syncId: string) => {
    await supabase.from('services').upsert({ ...service, sync_id: syncId });
  },
  getSales: async (syncId: string) => {
    const { data } = await supabase.from('sales').select('*').eq('sync_id', syncId);
    return data || [];
  },
  insertSale: async (sale: any, syncId: string) => {
    await supabase.from('sales').insert({ ...sale, sync_id: syncId });
  },
  getCashCloses: async (syncId: string) => {
    const { data } = await supabase.from('cash_closes').select('*').eq('sync_id', syncId);
    return data || [];
  },
  upsertCashClose: async (close: any, syncId: string) => {
    await supabase.from('cash_closes').upsert({ ...close, sync_id: syncId });
  }
};
