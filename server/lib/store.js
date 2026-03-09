import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { supabaseAdmin } from './supabase.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SEED_PATH = path.join(__dirname, '..', 'data', 'store.json');

function loadSeed() {
  const raw = fs.readFileSync(SEED_PATH, 'utf8');
  return JSON.parse(raw);
}

export async function readStore() {
  const { data, error } = await supabaseAdmin
    .from('app_store')
    .select('data')
    .eq('id', 1)
    .maybeSingle();

  if (error) {
    if (String(error.message || '').includes('relation "public.app_store" does not exist')) {
      throw new Error('Supabase table app_store is missing. Run supabase/app_schema.sql in SQL Editor.');
    }
    throw error;
  }

  if (data?.data) {
    return data.data;
  }

  const seed = loadSeed();
  const { error: insertError } = await supabaseAdmin
    .from('app_store')
    .upsert({ id: 1, data: seed }, { onConflict: 'id' });

  if (insertError) {
    throw insertError;
  }

  return seed;
}

export async function writeStore(store) {
  const { error } = await supabaseAdmin
    .from('app_store')
    .upsert({ id: 1, data: store }, { onConflict: 'id' });

  if (error) {
    throw error;
  }
}

export function nextId(prefix, list) {
  const max = list.reduce((acc, item) => {
    const n = Number(String(item.id).replace(/\D/g, ''));
    return Number.isFinite(n) ? Math.max(acc, n) : acc;
  }, 0);
  return `${prefix}${max + 1}`;
}

export async function getAppUserByAuthId(authId) {
  const { data, error } = await supabaseAdmin
    .from('app_users')
    .select('*')
    .eq('id', authId)
    .maybeSingle();

  if (error) {
    if (String(error.message || '').includes('relation "public.app_users" does not exist')) {
      return null;
    }
    throw error;
  }

  return data;
}
