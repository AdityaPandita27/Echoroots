import React, { useState, useEffect } from 'react';
import { UserAuthProfile, LanguageCode } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserAuthProfile;
  setUser: (user: UserAuthProfile) => void;
  isDarkMode?: boolean;
  language?: LanguageCode;
}

interface StoredAccount {
  name: string;
  email: string;
  password?: string;
  avatarUrl: string;
  badgesEarned: string[];
  travelLevel: string;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  user,
  setUser,
  isDarkMode = true,
  language = 'en'
}) => {
  const t = useTranslation(language);
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Reset form state when modal opens or mode changes
  useEffect(() => {
    if (isOpen) {
      setErrorMsg(null);
      setSuccessMsg(null);
      if (user.isLoggedIn) {
        setName(user.name || '');
        setEmail(user.email || '');
      } else {
        setEmail('');
        setPassword('');
        setName('');
      }
    }
  }, [isOpen, user.isLoggedIn, mode]);

  if (!isOpen) return null;

  // Retrieve accounts from localStorage
  const getStoredAccounts = (): StoredAccount[] => {
    try {
      const raw = localStorage.getItem('echoroots_accounts');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  };

  const saveStoredAccount = (account: StoredAccount) => {
    try {
      const accounts = getStoredAccounts();
      const existingIdx = accounts.findIndex(a => a.email.toLowerCase() === account.email.toLowerCase());
      if (existingIdx >= 0) {
        accounts[existingIdx] = account;
      } else {
        accounts.push(account);
      }
      localStorage.setItem('echoroots_accounts', JSON.stringify(accounts));
    } catch (e) {
      console.error('Failed to save account', e);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (!password || password.length < 4) {
      setErrorMsg('Password must be at least 4 characters long.');
      return;
    }

    const accounts = getStoredAccounts();

    if (mode === 'signup') {
      const cleanName = name.trim() || cleanEmail.split('@')[0];
      if (cleanName.length < 2) {
        setErrorMsg('Please enter a valid name.');
        return;
      }

      const existingAccount = accounts.find(a => a.email.toLowerCase() === cleanEmail);
      if (existingAccount) {
        setErrorMsg('An account with this email already exists. Please Sign In.');
        return;
      }

      const newAccount: StoredAccount = {
        name: cleanName,
        email: cleanEmail,
        password: password,
        avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(cleanEmail)}`,
        badgesEarned: ['Heritage Pioneer', 'Temple Explorer'],
        travelLevel: 'Heritage Voyager'
      };

      saveStoredAccount(newAccount);

      setUser({
        isLoggedIn: true,
        name: newAccount.name,
        email: newAccount.email,
        avatarUrl: newAccount.avatarUrl,
        badgesEarned: newAccount.badgesEarned,
        travelLevel: newAccount.travelLevel
      });

      setSuccessMsg(`🎉 Account created! Welcome, ${newAccount.name}!`);
      setTimeout(() => {
        setSuccessMsg(null);
        onClose();
      }, 1200);

    } else {
      // LOGIN MODE
      const existingAccount = accounts.find(a => a.email.toLowerCase() === cleanEmail);

      if (existingAccount) {
        if (existingAccount.password && existingAccount.password !== password) {
          setErrorMsg('Incorrect password. Please try again.');
          return;
        }

        setUser({
          isLoggedIn: true,
          name: existingAccount.name,
          email: existingAccount.email,
          avatarUrl: existingAccount.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(cleanEmail)}`,
          badgesEarned: existingAccount.badgesEarned.length ? existingAccount.badgesEarned : ['Heritage Explorer'],
          travelLevel: existingAccount.travelLevel || 'Heritage Voyager'
        });

        setSuccessMsg(`🔑 Welcome back, ${existingAccount.name}!`);
      } else {
        // Create account on first login if not exists
        const cleanName = cleanEmail.split('@')[0].replace('.', ' ');
        const formattedName = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);

        const newAccount: StoredAccount = {
          name: formattedName,
          email: cleanEmail,
          password: password,
          avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(cleanEmail)}`,
          badgesEarned: ['Temple Voyager', 'Heritage Scout'],
          travelLevel: 'Heritage Voyager'
        };

        saveStoredAccount(newAccount);

        setUser({
          isLoggedIn: true,
          name: newAccount.name,
          email: newAccount.email,
          avatarUrl: newAccount.avatarUrl,
          badgesEarned: newAccount.badgesEarned,
          travelLevel: newAccount.travelLevel
        });

        setSuccessMsg(`🔑 Logged in successfully as ${newAccount.name}!`);
      }

      setTimeout(() => {
        setSuccessMsg(null);
        onClose();
      }, 1200);
    }
  };

  const handleGoogleAuth = () => {
    const googleProfile: StoredAccount = {
      name: 'Ananya Sharma',
      email: 'ananya.sharma@gmail.com',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      badgesEarned: ['Taj Explorer', 'Chota Char Dham Pilgrim', 'Vedic Scholar'],
      travelLevel: 'Master Explorer'
    };

    saveStoredAccount(googleProfile);

    setUser({
      isLoggedIn: true,
      name: googleProfile.name,
      email: googleProfile.email,
      avatarUrl: googleProfile.avatarUrl,
      badgesEarned: googleProfile.badgesEarned,
      travelLevel: googleProfile.travelLevel
    });

    setSuccessMsg('🌐 Signed in with Google!');
    setTimeout(() => {
      setSuccessMsg(null);
      onClose();
    }, 1200);
  };

  const handleLogout = () => {
    setUser({
      isLoggedIn: false,
      name: 'Guest Traveler',
      email: '',
      badgesEarned: [],
      travelLevel: 'Novice Voyager'
    });
    setName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-md p-6 sm:p-8 rounded-[2rem] bg-[#FAF8F4]/95 dark:bg-[#1E1B18]/95 border border-[#C46A4A]/25 shadow-[0_20px_60px_rgba(0,0,0,0.4)] text-[#2C2420] dark:text-[#F5EDE4] transition-all duration-300">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 mb-4 border-b border-[#C46A4A]/20">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🔑</span>
            <h2 className="text-lg font-bold tracking-wider">
              {user.isLoggedIn ? (t['userProfileTitle'] || 'USER PROFILE') : mode === 'login' ? (t['signInTitle'] || 'SIGN IN TO ECHOGUIDE') : (t['createAccountTitle'] || 'CREATE AN ACCOUNT')}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/25 flex items-center justify-center text-sm font-bold hover:bg-[#C46A4A] hover:text-white transition-all cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Error Message */}
        {errorMsg && (
          <div className="p-3 mb-4 rounded-2xl bg-rose-500/15 border border-rose-400 text-rose-500 text-xs text-center font-mono">
            ⚠️ {errorMsg}
          </div>
        )}

        {/* Success Message */}
        {successMsg && (
          <div className="p-3 mb-4 rounded-2xl bg-[#C46A4A]/20 border border-[#C46A4A]/40 text-[#C46A4A] text-xs text-center font-mono animate-pulse">
            ✅ {successMsg}
          </div>
        )}

        {/* Logged In View */}
        {user.isLoggedIn ? (
          <div className="space-y-6 text-center">
            <div className="w-20 h-20 mx-auto rounded-full border-2 border-[#C46A4A] overflow-hidden shadow-lg bg-[#C46A4A]/10">
              <img
                src={user.avatarUrl}
                alt={user.name}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';
                }}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h3 className="text-xl font-bold">
                {user.name}
              </h3>
              <p className="text-xs text-[#C46A4A] font-semibold">{user.email}</p>
              <div className="inline-block mt-2 px-3.5 py-1 rounded-full bg-[#C46A4A]/15 border border-[#C46A4A]/30 text-[#C46A4A] text-[10px] uppercase font-bold">
                {t['rankLabel'] || 'RANK:'} {user.travelLevel}
              </div>
            </div>

            {/* Badges Earned */}
            <div className="p-4 rounded-3xl bg-[#C46A4A]/10 border border-[#C46A4A]/20 text-left space-y-2">
              <span className="text-xs text-[#C46A4A] uppercase font-bold block">
                🏆 {t['earnedBadgesTitle'] || 'EARNED HERITAGE BADGES'} ({user.badgesEarned.length})
              </span>
              <div className="flex flex-wrap gap-2">
                {user.badgesEarned.map((b, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-[#C46A4A]/20 border border-[#C46A4A]/40 text-[#C46A4A] text-[11px] font-semibold"
                  >
                    🏅 {b}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full py-3 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-500 font-bold text-xs uppercase hover:bg-rose-500 hover:text-white transition-all cursor-pointer"
            >
              {t['logOutBtn'] || 'LOG OUT'}
            </button>
          </div>
        ) : (
          /* Form for Login or Sign Up */
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 p-1.5 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/20 text-xs font-semibold mb-4">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setErrorMsg(null);
                }}
                className={`py-2 rounded-full transition-all cursor-pointer ${
                  mode === 'login'
                    ? 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold shadow-md'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                {t['signInBtn'] || 'SIGN IN'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setErrorMsg(null);
                }}
                className={`py-2 rounded-full transition-all cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold shadow-md'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                {t['signUpBtn'] || 'SIGN UP'}
              </button>
            </div>

            {mode === 'signup' && (
              <div>
                <label className="text-xs uppercase block mb-1 text-[#C46A4A] font-bold">
                  {t['fullNameLabel'] || 'Full Name'}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t['fullNamePlaceholder'] || 'e.g. Rahul Verma'}
                  className="w-full p-3.5 rounded-2xl bg-[#C46A4A]/10 border border-[#C46A4A]/25 text-xs focus:outline-none focus:border-[#C46A4A]"
                />
              </div>
            )}

            <div>
              <label className="text-xs uppercase block mb-1 text-[#C46A4A] font-bold">
                {t['emailAddressLabel'] || 'Email Address'}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t['emailPlaceholder'] || 'name@example.com'}
                className="w-full p-3.5 rounded-2xl bg-[#C46A4A]/10 border border-[#C46A4A]/25 text-xs focus:outline-none focus:border-[#C46A4A]"
              />
            </div>

            <div>
              <label className="text-xs uppercase block mb-1 text-[#C46A4A] font-bold">
                {t['passwordLabel'] || 'Password'}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-3.5 rounded-2xl bg-[#C46A4A]/10 border border-[#C46A4A]/25 text-xs focus:outline-none focus:border-[#C46A4A]"
              />
            </div>

            <button
              type="submit"
              className="w-full er-pill-btn justify-center"
            >
              {mode === 'login' ? (t['signInBtn'] || 'SIGN IN') : (t['createAccountBtn'] || 'CREATE ACCOUNT')}
            </button>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-[#C46A4A]/20"></div>
              <span className="flex-shrink mx-3 text-[10px] text-[#C46A4A]/60">{t['orDivider'] || 'OR'}</span>
              <div className="flex-grow border-t border-[#C46A4A]/20"></div>
            </div>

            <button
              type="button"
              onClick={handleGoogleAuth}
              className="w-full py-3 rounded-full border border-[#C46A4A]/30 bg-[#C46A4A]/10 text-xs flex items-center justify-center gap-2 hover:bg-[#C46A4A] hover:text-white transition-all cursor-pointer font-semibold"
            >
              <span>🌐</span>
              <span>{t['continueWithGoogle'] || 'CONTINUE WITH GOOGLE'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const demoProfile: StoredAccount = {
                  name: 'Vikramaditya Roy',
                  email: 'vikram.heritage@echoguide.in',
                  avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
                  badgesEarned: ['Taj Mahal Explorer', 'Khatu Shyam Devotee', 'Char Dham Voyager'],
                  travelLevel: 'Senior Heritage Architect'
                };
                saveStoredAccount(demoProfile);
                setUser({
                  isLoggedIn: true,
                  name: demoProfile.name,
                  email: demoProfile.email,
                  avatarUrl: demoProfile.avatarUrl,
                  badgesEarned: demoProfile.badgesEarned,
                  travelLevel: demoProfile.travelLevel
                });
                setSuccessMsg('⚡ Instant Demo Login Successful!');
                setTimeout(() => {
                  setSuccessMsg(null);
                  onClose();
                }, 800);
              }}
              className="w-full er-pill-btn justify-center text-xs mt-2"
            >
              {t['instantDemoLogin'] || '⚡ INSTANT DEMO LOGIN (1-CLICK)'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
