import { supabaseAdmin, supabasePublic } from '../lib/supabase.js';
import { getAppUserByAuthId } from '../lib/store.js';

function isMissingTableError(message) {
  return String(message || '').includes('relation "public.app_users" does not exist');
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const { data: authData, error: authError } = await supabasePublic.auth.signInWithPassword({
      email: String(email).trim().toLowerCase(),
      password,
    });

    if (authError || !authData.user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    let appUser = await getAppUserByAuthId(authData.user.id);

    if (!appUser) {
      const fallback = {
        id: authData.user.id,
        email: authData.user.email,
        username: authData.user.user_metadata?.username || authData.user.email?.split('@')[0] || 'user',
        full_name: authData.user.user_metadata?.fullName || authData.user.user_metadata?.username || 'User',
        role: authData.user.user_metadata?.role || 'player',
        avatar: null,
      };

      const { error: insertError } = await supabaseAdmin.from('app_users').upsert(fallback, { onConflict: 'id' });
      if (insertError && !isMissingTableError(insertError.message)) {
        throw insertError;
      }
      appUser = fallback;
    }

    return res.json({
      user: {
        id: appUser.id,
        email: appUser.email,
        username: appUser.username,
        fullName: appUser.full_name,
        role: appUser.role,
        avatar: appUser.avatar,
      },
      session: authData.session,
    });
  } catch (error) {
    console.error('login error', error);
    return res.status(500).json({ message: error.message || 'Login failed' });
  }
}

export async function signup(req, res) {
  try {
    const { email, password, role = 'player' } = req.body;
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const normalizedRole = String(role || 'player').toLowerCase();

    if (!normalizedEmail || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({ message: 'Enter a valid email address' });
    }

    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    if (!['player', 'org'].includes(normalizedRole)) {
      return res.status(400).json({ message: 'Role must be player or org' });
    }

    const username = normalizedEmail.split('@')[0];

    const { data: createData, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email: normalizedEmail,
      password,
      email_confirm: true,
      user_metadata: {
        role: normalizedRole,
        username,
        fullName: username,
      },
    });

    if (createError || !createData.user) {
      const message = String(createError?.message || 'Signup failed');
      if (message.toLowerCase().includes('fetch failed')) {
        return res.status(503).json({ message: 'Auth service unreachable. Check internet/firewall and try again.' });
      }
      const status = message.toLowerCase().includes('already') ? 409 : 400;
      return res.status(status).json({ message });
    }

    const appUser = {
      id: createData.user.id,
      email: normalizedEmail,
      username,
      full_name: username,
      role: normalizedRole,
      avatar: null,
    };

    const { error: insertError } = await supabaseAdmin.from('app_users').insert(appUser);
    if (insertError && !isMissingTableError(insertError.message)) {
      throw insertError;
    }

    return res.status(201).json({
      user: {
        id: appUser.id,
        email: appUser.email,
        username: appUser.username,
        fullName: appUser.full_name,
        role: appUser.role,
        avatar: appUser.avatar,
      },
    });
  } catch (error) {
    console.error('signup error', error);
    return res.status(500).json({ message: error.message || 'Signup failed' });
  }
}
