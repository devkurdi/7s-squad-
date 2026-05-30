'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home as HomeIcon, Trophy, LogIn, LogOut, Shield, Clock, Star,
  ChevronLeft, ChevronRight, Plus, Trash2, Save,
  CheckCircle, XCircle, AlertCircle, ArrowRight,
  MessageCircle, Crown, Medal, Zap, BookOpen, Brain,
  Globe, Sparkles, RefreshCw, X, Image as ImageIcon, User,
  Swords, Eye, EyeOff, UserPlus, Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAppStore, PlayerState, QuestionState, CategoryState } from '@/store/useAppStore';
import { t } from '@/lib/translations';
import { toast } from 'sonner';

// ============================================================
// AVATAR OPTIONS
// ============================================================
const AVATAR_OPTIONS = [
  '🦁', '🐺', '🦅', '🐉', '⚡', '🔥', '💎', '🎯',
  '🎮', '🏆', '🚀', '⭐', '🌟', '💪', '🧠', '👑',
];

// ============================================================
// MAIN APP COMPONENT
// ============================================================
export default function Home() {
  const {
    language, setLanguage,
    activeTab, setActiveTab,
    player, setPlayer,
    isAdminAuthenticated, setAdminAuthenticated,
  } = useAppStore();

  return (
    <div className="min-h-screen flex flex-col bg-background particles-bg">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6 max-w-5xl">
        <AnimatePresence mode="wait">
          {!player ? (
            <LoginScreen key="login" />
          ) : (
            <>
              {activeTab === 'home' && <HomeTab key="home" />}
              {activeTab === 'quiz' && <QuizTab key="quiz" />}
              {activeTab === 'leaderboard' && <LeaderboardTab key="leaderboard" />}
            </>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

// ============================================================
// LOGIN / REGISTER SCREEN (Full Screen)
// ============================================================
function LoginScreen() {
  const { language, setPlayer } = useAppStore();
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState('');
  const [avatarType, setAvatarType] = useState<'default' | 'emoji' | 'uploaded'>('default');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setAvatarUrl(base64);
      setAvatarType('uploaded');
      setSelectedEmoji('');
    };
    reader.readAsDataURL(file);
  };

  const handleRegister = async () => {
    if (!name.trim()) { toast.error(t('nameRequired', language)); return; }
    if (!password.trim()) { toast.error(t('passwordRequired', language)); return; }
    if (password !== confirmPassword) { toast.error(t('passwordMismatch', language)); return; }
    setLoading(true);
    try {
      const finalAvatarUrl = avatarType === 'emoji' ? selectedEmoji : avatarUrl;
      const finalAvatarType = avatarType === 'emoji' ? 'emoji' : avatarType;
      const res = await fetch('/api/players', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), password, avatarUrl: finalAvatarUrl, avatarType: finalAvatarType }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || t('nameExists', language));
        return;
      }
      setPlayer({
        id: data.id,
        name: data.name,
        password,
        avatarUrl: data.avatarUrl,
        avatarType: data.avatarType,
        totalScore: 0,
        correctAnswers: 0,
        totalAnswers: 0,
        rank: 0,
      });
      toast.success(t('registerSuccess', language));
    } catch {
      toast.error(t('nameExists', language));
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!name.trim()) { toast.error(t('nameRequired', language)); return; }
    if (!password.trim()) { toast.error(t('passwordRequired', language)); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/players', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', name: name.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || t('wrongPasswordAuth', language));
        return;
      }
      setPlayer({
        id: data.id,
        name: data.name,
        password,
        avatarUrl: data.avatarUrl,
        avatarType: data.avatarType,
        totalScore: data.totalScore || 0,
        correctAnswers: data.correctAnswers || 0,
        totalAnswers: data.totalAnswers || 0,
        rank: 0,
      });
      toast.success(t('loginSuccess', language));
    } catch {
      toast.error(t('wrongPasswordAuth', language));
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex items-center justify-center min-h-[70vh]"
    >
      <div className="w-full max-w-md">
        <Card className="card-blue-glow rounded-3xl animate-border-glow overflow-hidden">
          {/* Header with glowing title */}
          <div className="hero-gradient p-8 pb-6 text-center">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="w-20 h-20 mx-auto rounded-2xl metallic-gradient flex items-center justify-center shadow-2xl shadow-blue-glow/50 ring-2 ring-white/10 mb-4">
                <Swords className="w-10 h-10 text-white drop-shadow-lg" />
              </div>
            </motion.div>
            <h1 className="text-3xl font-black text-blue-red-shimmer mb-1">7S SQUAD PSYAR</h1>
          </div>

          <CardContent className="p-6 space-y-5">
            {/* Mode Toggle */}
            <div className="flex rounded-xl overflow-hidden border border-blue-glow/30">
              <button
                className={`flex-1 py-3 text-center font-black text-sm transition-all duration-300 ${
                  mode === 'register'
                    ? 'btn-blue-glow text-white shadow-lg shadow-blue-glow/30'
                    : 'bg-secondary/20 text-muted-foreground hover:bg-secondary/40'
                }`}
                onClick={() => setMode('register')}
              >
                {t('registerMode', language)}
              </button>
              <button
                className={`flex-1 py-3 text-center font-black text-sm transition-all duration-300 ${
                  mode === 'login'
                    ? 'btn-red-glow text-white shadow-lg shadow-red-glow/30'
                    : 'bg-secondary/20 text-muted-foreground hover:bg-secondary/40'
                }`}
                onClick={() => setMode('login')}
              >
                {t('loginMode', language)}
              </button>
            </div>

            {/* Name Input */}
            <div className="space-y-2">
              <Label className="text-sm text-blue-light font-bold">{t('enterName', language)}</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('enterName', language)}
                className="bg-secondary/30 border-blue-glow/30 focus:border-neon-blue text-foreground placeholder:text-muted-foreground h-12 text-base"
              />
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <Label className="text-sm text-blue-light font-bold">{t('password', language)}</Label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('enterPassword', language)}
                  className="bg-secondary/30 border-blue-glow/30 focus:border-neon-blue text-foreground placeholder:text-muted-foreground h-12 text-base pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-blue-light transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password (Register only) */}
            <AnimatePresence>
              {mode === 'register' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <Label className="text-sm text-blue-light font-bold">{t('confirmPassword', language)}</Label>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder={t('enterConfirmPassword', language)}
                      className="bg-secondary/30 border-blue-glow/30 focus:border-neon-blue text-foreground placeholder:text-muted-foreground h-12 text-base pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-blue-light transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Avatar Selection (Register only) */}
            <AnimatePresence>
              {mode === 'register' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3"
                >
                  <Label className="text-sm text-blue-light font-bold">{t('chooseAvatar', language)}</Label>
                  <div className="grid grid-cols-8 gap-2">
                    {AVATAR_OPTIONS.map((emoji) => (
                      <button
                        key={emoji}
                        className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all duration-200 ${
                          selectedEmoji === emoji
                            ? 'btn-blue-glow ring-2 ring-neon-blue scale-110'
                            : 'bg-secondary/30 hover:bg-secondary/60 border border-blue-glow/10 hover:border-blue-glow/30'
                        }`}
                        onClick={() => {
                          setSelectedEmoji(emoji);
                          setAvatarType('emoji');
                          setAvatarUrl('');
                        }}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-blue-light whitespace-nowrap">{t('uploadAvatar', language)}</Label>
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      className="border-blue-glow/30 hover:bg-blue-glow/10 text-blue-light"
                    >
                      <ImageIcon className="w-4 h-4 ml-1" />
                      {t('uploadAvatar', language)}
                    </Button>
                  </div>

                  {/* Avatar Preview */}
                  <div className="flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full btn-blue-glow flex items-center justify-center overflow-hidden ring-2 ring-neon-blue/50">
                      {avatarType === 'emoji' && selectedEmoji ? (
                        <span className="text-4xl">{selectedEmoji}</span>
                      ) : avatarType === 'uploaded' && avatarUrl ? (
                        <img src={avatarUrl} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-10 h-10 text-white/60" />
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <Button
              onClick={mode === 'register' ? handleRegister : handleLogin}
              disabled={loading}
              className={`w-full text-white font-black text-base py-6 rounded-2xl ${
                mode === 'register' ? 'btn-blue-glow' : 'btn-red-glow'
              }`}
            >
              {loading ? (
                <RefreshCw className="w-5 h-5 animate-spin ml-2" />
              ) : mode === 'register' ? (
                <Save className="w-5 h-5 ml-2" />
              ) : (
                <LogIn className="w-5 h-5 ml-2" />
              )}
              {mode === 'register' ? t('registerMode', language) : t('loginMode', language)}
            </Button>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}

// ============================================================
// NAVBAR COMPONENT
// ============================================================
function Navbar() {
  const { language, setLanguage, player, isAdminAuthenticated, setAdminAuthenticated } = useAppStore();
  const [showProfile, setShowProfile] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 glass-effect">
        <div className="container mx-auto px-3 max-w-5xl">
          <div className="flex items-center justify-between h-14">
            {/* Left: Profile/Avatar */}
            <div className="flex items-center gap-1 shrink-0">
              {player && (
                <div className="relative">
                  <Button
                    variant="ghost"
                    className="flex items-center gap-1.5 hover:bg-blue-glow/20 transition-all group px-2"
                    onClick={() => setShowProfile(!showProfile)}
                  >
                    <div className="w-8 h-8 rounded-full btn-blue-glow flex items-center justify-center text-sm overflow-hidden ring-2 ring-blue-glow/50">
                      {player.avatarType === 'emoji' ? (
                        <span className="text-base">{player.avatarUrl}</span>
                      ) : player.avatarType === 'uploaded' && player.avatarUrl ? (
                        <img src={player.avatarUrl} alt="" className="w-full h-full object-cover rounded-full" />
                      ) : (
                        <User className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <span className="text-xs font-medium max-w-[70px] truncate text-blue-light hidden sm:inline">{player.name}</span>
                  </Button>

                  {/* Profile Popup */}
                  <AnimatePresence>
                    {showProfile && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-72 z-50"
                      >
                        <ProfilePopup onClose={() => setShowProfile(false)} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Center: App Name */}
            <motion.div className="text-sm sm:text-xl font-black text-blue-red-shimmer tracking-wider text-center shrink-0 px-2">
              7S SQUAD PSYAR
            </motion.div>

            {/* Right: Language + Admin Button */}
            <div className="flex items-center gap-1 shrink-0">
              {/* Language Switcher - compact */}
              <div className="flex items-center gap-0.5 glass-card rounded-lg p-0.5">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`text-[10px] px-2 py-1 rounded-md transition-all ${language === 'badini' ? 'btn-blue-glow text-white' : 'hover:bg-blue-glow/10'}`}
                  onClick={() => setLanguage('badini')}
                >
                  {t('langBadini', language)}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`text-[10px] px-2 py-1 rounded-md transition-all ${language === 'sorani' ? 'btn-red-glow text-white' : 'hover:bg-red-glow/10'}`}
                  onClick={() => setLanguage('sorani')}
                >
                  {t('langSorani', language)}
                </Button>
              </div>

              {/* Admin Button */}
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-red-glow/20 transition-all group h-9 w-9"
                onClick={() => setShowAdmin(true)}
              >
                <Shield className="w-5 h-5 text-red-light group-hover:text-neon-red transition-colors" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Admin Panel - Slide from Right */}
      <AnimatePresence>
        {showAdmin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex justify-end"
            onClick={() => setShowAdmin(false)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="relative w-[95vw] sm:w-[440px] h-full glass-card border-l-2 border-blue-glow/40 rounded-l-2xl overflow-hidden flex flex-col shadow-2xl shadow-blue-glow/20"
              onClick={(e) => e.stopPropagation()}
            >
              <AdminPanel onClose={() => setShowAdmin(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ============================================================
// PROFILE POPUP (shown when clicking avatar in navbar)
// ============================================================
function ProfilePopup({ onClose }: { onClose: () => void }) {
  const { language, player, setPlayer } = useAppStore();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteName, setDeleteName] = useState('');
  const [deletePassword, setDeletePassword] = useState('');
  const [showDeletePassword, setShowDeletePassword] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Close on click outside
  const popupRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [onClose]);

  const handleDelete = async () => {
    if (!deleteName.trim() || !deletePassword.trim()) {
      toast.error(t('deleteConfirm', language));
      return;
    }
    setDeleting(true);
    try {
      const res = await fetch('/api/players', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', name: deleteName.trim(), password: deletePassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || t('wrongPasswordAuth', language));
        return;
      }
      setPlayer(null);
      toast.success(t('accountDeleted', language));
      onClose();
    } catch {
      toast.error(t('wrongPasswordAuth', language));
    } finally {
      setDeleting(false);
    }
  };

  const handleLogout = () => {
    setPlayer(null);
    toast.success(t('logoutBtn', language));
    onClose();
  };

  if (!player) return null;

  return (
    <div ref={popupRef} className="glass-card border border-blue-glow/40 rounded-2xl shadow-2xl shadow-blue-glow/20 overflow-hidden">
      <div className="hero-gradient p-5 text-center">
        <div className="w-16 h-16 mx-auto rounded-full btn-blue-glow flex items-center justify-center overflow-hidden ring-2 ring-neon-blue/50 mb-3">
          {player.avatarType === 'emoji' ? (
            <span className="text-3xl">{player.avatarUrl}</span>
          ) : player.avatarType === 'uploaded' && player.avatarUrl ? (
            <img src={player.avatarUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <User className="w-8 h-8 text-white" />
          )}
        </div>
        <h3 className="font-black text-lg text-white">{player.name}</h3>
      </div>

      <div className="p-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center p-3 rounded-xl bg-blue-deep/20 border border-blue-glow/20">
            <p className="text-2xl font-black text-neon-blue">{player.totalScore}</p>
            <p className="text-xs text-muted-foreground">{t('points', language)}</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-green-900/20 border border-green-500/20">
            <p className="text-2xl font-black text-green-400">{player.correctAnswers}</p>
            <p className="text-xs text-muted-foreground">{t('correctAnswers', language)}</p>
          </div>
        </div>

        {/* Delete Account Section */}
        <AnimatePresence>
          {showDeleteConfirm ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3 p-4 rounded-xl bg-red-900/20 border border-red-glow/30"
            >
              <p className="text-sm text-red-300 font-bold text-center">{t('deleteConfirm', language)}</p>
              <Input
                value={deleteName}
                onChange={(e) => setDeleteName(e.target.value)}
                placeholder={t('enterName', language)}
                className="bg-secondary/30 border-red-glow/30 focus:border-neon-red h-10 text-sm"
              />
              <div className="relative">
                <Input
                  type={showDeletePassword ? 'text' : 'password'}
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  placeholder={t('enterPassword', language)}
                  className="bg-secondary/30 border-red-glow/30 focus:border-neon-red h-10 text-sm pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowDeletePassword(!showDeletePassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-red-light transition-colors"
                >
                  {showDeletePassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex-1 btn-red-glow text-white font-bold rounded-xl h-10 text-sm"
                >
                  {deleting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4 ml-1" />}
                  {t('deleteAccount', language)}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowDeleteConfirm(false)}
                  className="border-red-glow/30 text-red-light rounded-xl h-10 text-sm"
                >
                  {t('cancel', language)}
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div className="space-y-2">
              <Button
                variant="outline"
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full border-red-glow/30 hover:bg-red-glow/10 text-red-light font-bold rounded-xl h-10 text-sm"
              >
                <Trash2 className="w-4 h-4 ml-2" />
                {t('deleteAccount', language)}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Logout Button */}
        <Button
          variant="outline"
          onClick={handleLogout}
          className="w-full border-blue-glow/30 hover:bg-blue-glow/10 text-blue-light font-bold rounded-xl h-10 text-sm"
        >
          <LogOut className="w-4 h-4 ml-2" />
          {t('logoutBtn', language)}
        </Button>
      </div>
    </div>
  );
}

// ============================================================
// HOME TAB
// ============================================================
function HomeTab() {
  const { language, setActiveTab, player } = useAppStore();

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl hero-gradient p-8 md:p-14 animate-pulse-glow">
        <div className="absolute inset-0 animate-shimmer" />
        <div className="relative z-10 text-center space-y-7">
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
            <div className="w-28 h-28 mx-auto rounded-2xl metallic-gradient flex items-center justify-center shadow-2xl shadow-blue-glow/50 ring-2 ring-white/10">
              <Swords className="w-14 h-14 text-white drop-shadow-lg" />
            </div>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl font-black text-blue-red-shimmer leading-tight"
            initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}>
            {t('welcomeTitle', language)}
          </motion.h1>

          <motion.p className="text-lg md:text-xl text-blue-light/80 font-medium"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            {t('welcomeSubtitle', language)}
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center pt-2">
            <Button onClick={() => setActiveTab('quiz')} size="lg"
              className="btn-blue-glow text-white font-black text-lg px-10 py-7 rounded-2xl">
              <Zap className="w-6 h-6 ml-2" />{t('startQuiz', language)}
            </Button>
            <Button onClick={() => setActiveTab('leaderboard')} size="lg" variant="outline"
              className="border-red-glow/50 hover:bg-red-glow/10 text-red-light font-black text-lg px-10 py-7 rounded-2xl hover:text-neon-red transition-all">
              <Trophy className="w-6 h-6 ml-2" />{t('viewLeaderboard', language)}
            </Button>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { icon: Brain, title: t('chooseCategory', language), type: 'blue' },
          { icon: Clock, title: t('timer', language) + ' - 60s', type: 'red' },
          { icon: Trophy, title: t('top100', language), type: 'blue' },
        ].map((feature, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + idx * 0.15 }}>
            <Card className={`${feature.type === 'blue' ? 'card-blue-glow' : 'card-red-glow'} hover:scale-105 transition-all duration-300 cursor-pointer group rounded-2xl`}>
              <CardContent className="p-7 text-center space-y-4">
                <div className={`w-14 h-14 mx-auto rounded-xl ${feature.type === 'blue' ? 'btn-blue-glow' : 'btn-red-glow'} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <p className="text-sm text-muted-foreground font-medium">{feature.title}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Player Stats */}
      {player && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="card-blue-glow rounded-2xl animate-border-glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full btn-blue-glow flex items-center justify-center overflow-hidden ring-2 ring-neon-blue/50">
                    {player.avatarType === 'emoji' ? <span className="text-2xl">{player.avatarUrl}</span>
                    : player.avatarType === 'uploaded' && player.avatarUrl ? <img src={player.avatarUrl} alt="" className="w-full h-full object-cover" />
                    : <User className="w-7 h-7 text-white" />}
                  </div>
                  <div>
                    <p className="font-black text-lg">{player.name}</p>
                    <p className="text-sm text-muted-foreground">{t('yourRank', language)}</p>
                  </div>
                </div>
                <div className="flex gap-8">
                  <div className="text-center">
                    <p className="text-3xl font-black text-blue-light">{player.totalScore}</p>
                    <p className="text-xs text-muted-foreground">{t('points', language)}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-black text-red-light">{player.correctAnswers}</p>
                    <p className="text-xs text-muted-foreground">{t('correctAnswers', language)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}

// ============================================================
// QUIZ TAB
// ============================================================
function QuizTab() {
  const {
    language, player, setPlayer, currentQuestions, setCurrentQuestions,
    currentQuestionIndex, setCurrentQuestionIndex, answeredQuestionIds, addAnsweredQuestionId,
    sessionScore, setSessionScore, sessionCorrectCount, setSessionCorrectCount,
    selectedCategoryId, setSelectedCategoryId, sessionId, setSessionId,
    isAnswerLocked, setAnswerLocked, lastAnswerResult, setLastAnswerResult,
    selectedAnswer, setSelectedAnswer,
    resetQuiz, setActiveTab,
  } = useAppStore();

  const [categories, setCategories] = useState<CategoryState[]>([]);
  const [quizPhase, setQuizPhase] = useState<'categories' | 'playing' | 'result'>('categories');
  const [timer, setTimer] = useState(60);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    try { const res = await fetch('/api/categories'); setCategories(await res.json()); }
    catch (err) { console.error('Error fetching categories:', err); }
  };

  useEffect(() => {
    if (quizPhase !== 'playing' || isAnswerLocked) return;
    setTimer(60);
    timerRef.current = setInterval(() => {
      setTimer((prev) => { if (prev <= 1) { clearInterval(timerRef.current!); handleTimeout(); return 0; } return prev - 1; });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [currentQuestionIndex, quizPhase, isAnswerLocked]);

  const handleTimeout = useCallback(() => {
    if (isAnswerLocked) return;
    setAnswerLocked(true); setLastAnswerResult('timeout'); setSelectedAnswer('');
    const q = currentQuestions[currentQuestionIndex];
    if (q) { addAnsweredQuestionId(q.id); updateSessionAndPlayer(q.id, false, 0); }
  }, [isAnswerLocked, currentQuestionIndex, currentQuestions]);

  const updateSessionAndPlayer = async (questionId: string, isCorrect: boolean, scoreAdd: number) => {
    try {
      if (sessionId) await fetch('/api/sessions', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: sessionId, answeredQuestionId: questionId, addScore: scoreAdd, isCorrect }) });
      if (player) {
        const res = await fetch('/api/players', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: player.id, addScore: scoreAdd, addCorrect: isCorrect ? 1 : 0, addTotal: 1 }) });
        const updated = await res.json();
        setPlayer({ ...player, totalScore: updated.totalScore, correctAnswers: updated.correctAnswers, totalAnswers: updated.totalAnswers });
      }
    } catch (err) { console.error('Error updating session:', err); }
  };

  const startQuiz = async (categoryId: string) => {
    if (!player) { toast.error(language === 'badini' ? 'سەرەتا خۆتۆمار بکە' : 'سەرەتا خۆتۆمار بکە'); return; }
    setLoading(true);
    try {
      const sessionRes = await fetch('/api/sessions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ playerId: player.id, categoryId }) });
      setSessionId((await sessionRes.json()).id);
      const qRes = await fetch(`/api/questions?categoryId=${categoryId}`);
      const questions = await qRes.json();
      if (questions.length === 0) { toast.error(t('noQuestions', language)); setLoading(false); return; }
      const shuffled = [...questions].sort(() => Math.random() - 0.5);
      setCurrentQuestions(shuffled); setSelectedCategoryId(categoryId); setCurrentQuestionIndex(0);
      setSessionScore(0); setSessionCorrectCount(0); setAnswerLocked(false); setLastAnswerResult(null); setSelectedAnswer(null);
      setQuizPhase('playing');
    } catch (err) { console.error('Error starting quiz:', err); } finally { setLoading(false); }
  };

  const handleAnswer = async (answer: string) => {
    if (isAnswerLocked) return;
    setAnswerLocked(true); setSelectedAnswer(answer); if (timerRef.current) clearInterval(timerRef.current);
    const q = currentQuestions[currentQuestionIndex]; if (!q) return;
    const isCorrect = answer === q.correctAnswer; const scoreAdd = isCorrect ? 10 : 0;
    setLastAnswerResult(isCorrect ? 'correct' : 'wrong');
    setSessionScore(sessionScore + scoreAdd); if (isCorrect) setSessionCorrectCount(sessionCorrectCount + 1);
    addAnsweredQuestionId(q.id); await updateSessionAndPlayer(q.id, isCorrect, scoreAdd);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex + 1 >= currentQuestions.length) endQuiz();
    else { setCurrentQuestionIndex(currentQuestionIndex + 1); setAnswerLocked(false); setLastAnswerResult(null); setSelectedAnswer(null); setTimer(60); }
  };

  const endQuiz = async () => {
    if (sessionId) { try { await fetch('/api/sessions', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: sessionId, endSession: true }) }); } catch {} }
    setQuizPhase('result');
  };

  const getCategoryIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('زانست') || n.includes('science')) return Brain;
    if (n.includes('ئایین') || n.includes('religio')) return BookOpen;
    if (n.includes('گشتی') || n.includes('general')) return Globe;
    return Sparkles;
  };

  const currentQuestion = currentQuestions[currentQuestionIndex];
  const getOptionText = (q: QuestionState, opt: 'A' | 'B' | 'C' | 'D') => {
    if (language === 'sorani') { const ku = opt === 'A' ? q.optionAKu : opt === 'B' ? q.optionBKu : opt === 'C' ? q.optionCKu : q.optionDKu; if (ku) return ku; }
    return opt === 'A' ? q.optionA : opt === 'B' ? q.optionB : opt === 'C' ? q.optionC : q.optionD;
  };
  const getQuestionText = (q: QuestionState) => language === 'sorani' && q.textKu ? q.textKu : q.text;
  const getCorrectOptionText = () => currentQuestion ? getOptionText(currentQuestion, currentQuestion.correctAnswer as 'A' | 'B' | 'C' | 'D') : '';

  // CATEGORIES PHASE
  if (quizPhase === 'categories') {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-blue-red-shimmer">{t('chooseCategory', language)}</h2>
          <div className="divider-glow w-48 mx-auto" />
        </div>

        {categories.length === 0 ? (
          <Card className="card-blue-glow rounded-2xl"><CardContent className="p-8 text-center"><Sparkles className="w-12 h-12 mx-auto text-blue-light mb-3" /><p className="text-muted-foreground">{t('noCategories', language)}</p></CardContent></Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {categories.map((cat, idx) => {
              const Icon = getCategoryIcon(cat.name); const count = cat._count?.questions || 0;
              return (
                <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}>
                  <Card className={`card-blue-glow hover:scale-[1.04] transition-all duration-300 cursor-pointer group rounded-2xl overflow-hidden`}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl btn-blue-glow flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-blue-glow/30">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-black text-lg">{language === 'sorani' && cat.nameKu ? cat.nameKu : cat.name}</h3>
                          <p className="text-sm text-muted-foreground">{count} {t('questionsCount', language)}</p>
                        </div>
                        <Button onClick={() => startQuiz(cat.id)} disabled={loading || count === 0}
                          className="btn-blue-glow text-white rounded-xl px-5">
                          {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}

        <div className="text-center">
          <Button variant="ghost" onClick={() => setActiveTab('home')} className="text-muted-foreground hover:text-blue-light">
            <ChevronRight className="w-4 h-4 ml-1" />{t('goHome', language)}
          </Button>
        </div>
      </motion.div>
    );
  }

  // PLAYING PHASE
  if (quizPhase === 'playing' && currentQuestion) {
    const progressPercent = (timer / 60) * 100;
    const questionProgress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;

    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-5">
        {/* Top Info Bar */}
        <div className="flex items-center justify-between">
          <Badge className="bg-blue-deep/40 border border-blue-glow/50 text-neon-blue px-4 py-1.5 text-sm font-bold">
            {t('questionOf', language)} {currentQuestionIndex + 1}/{currentQuestions.length}
          </Badge>
          <div className="flex items-center gap-3">
            <Badge className="bg-red-deep/40 border border-red-glow/50 text-neon-red px-4 py-1.5 text-sm font-bold">
              <Star className="w-3.5 h-3.5 ml-1" />{sessionScore}
            </Badge>
            <Badge className="bg-green-900/40 border border-green-500/50 text-green-400 px-4 py-1.5 text-sm font-bold">
              <CheckCircle className="w-3.5 h-3.5 ml-1" />{sessionCorrectCount}
            </Badge>
          </div>
        </div>

        {/* Timer */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground flex items-center gap-1.5"><Clock className="w-4 h-4" />{t('timeLeft', language)}</span>
            <span className={`font-black text-lg ${timer <= 10 ? 'text-red-500 animate-pulse' : timer <= 30 ? 'text-yellow-400' : 'text-neon-blue'}`}>
              {timer} {t('seconds', language)}
            </span>
          </div>
          <div className="relative">
            <Progress value={progressPercent}
              className={`h-3.5 rounded-full ${timer <= 10 ? '[&>div]:bg-red-500' : timer <= 30 ? '[&>div]:bg-yellow-400' : '[&>div]:bg-neon-blue'}`} />
            {timer <= 10 && <div className="absolute inset-0 rounded-full animate-ping opacity-20 bg-red-500" />}
          </div>
        </div>

        <Progress value={questionProgress} className="h-1.5 rounded-full [&>div]:bg-neon-red" />

        {/* Question Card */}
        <motion.div key={currentQuestionIndex} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
          <Card className="card-blue-glow rounded-2xl animate-border-glow">
            <CardContent className="p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-black text-center leading-relaxed mb-8">
                {getQuestionText(currentQuestion)}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                  const isCorrectOption = currentQuestion.correctAnswer === opt;
                  const isSelectedAnswer = selectedAnswer === opt;
                  const isBlue = opt === 'A' || opt === 'C';
                  const optNumLabels: Record<string, string> = { A: '١', B: '٢', C: '٣', D: '٤' };
                  let optClass = 'rounded-2xl p-4 transition-all duration-200 ';
                  if (isAnswerLocked) {
                    if (isCorrectOption) {
                      // Correct option - GREEN
                      optClass += 'option-correct';
                    } else if (isSelectedAnswer) {
                      // Clicked wrong option - RED
                      optClass += 'option-wrong';
                    } else {
                      // Other options - dimmed
                      optClass += 'option-btn option-dimmed';
                    }
                  } else {
                    if (isBlue) optClass += 'option-btn border border-blue-glow/30 hover:border-blue-glow/60 hover:bg-blue-glow/10 cursor-pointer';
                    else optClass += 'option-btn border border-red-glow/30 hover:border-red-glow/60 hover:bg-red-glow/10 cursor-pointer';
                  }

                  return (
                    <motion.button key={opt} className={optClass} onClick={() => handleAnswer(opt)} disabled={isAnswerLocked}
                      whileTap={!isAnswerLocked ? { scale: 0.97 } : undefined}
                      whileHover={!isAnswerLocked ? { scale: 1.02 } : undefined}>
                      <div className="flex items-center gap-3">
                        <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black ${
                          isAnswerLocked && isCorrectOption ? 'bg-green-500 text-white shadow-lg shadow-green-500/30' :
                          isAnswerLocked && isSelectedAnswer ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' :
                          isBlue ? 'bg-blue-glow/30 text-neon-blue border border-blue-glow/40' :
                          'bg-red-glow/30 text-neon-red border border-red-glow/40'
                        }`}>{optNumLabels[opt]}</span>
                        <span className="flex-1 font-bold text-sm">{getOptionText(currentQuestion, opt)}</span>
                        {isAnswerLocked && isCorrectOption && <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />}
                        {isAnswerLocked && isSelectedAnswer && !isCorrectOption && <XCircle className="w-5 h-5 text-red-400 shrink-0" />}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Answer Feedback */}
              <AnimatePresence>
                {isAnswerLocked && lastAnswerResult && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className={`mt-6 p-5 rounded-xl text-center font-bold text-base ${
                      lastAnswerResult === 'correct' ? 'bg-green-900/30 border border-green-500/50 text-green-300 shadow-lg shadow-green-500/10'
                      : lastAnswerResult === 'wrong' ? 'bg-red-900/30 border border-red-500/50 text-red-300 shadow-lg shadow-red-500/10'
                      : 'bg-yellow-900/30 border border-yellow-500/50 text-yellow-300 shadow-lg shadow-yellow-500/10'
                    }`}>
                    {lastAnswerResult === 'correct' && <div className="flex items-center justify-center gap-2"><CheckCircle className="w-5 h-5" />{t('correctAnswer', language)}</div>}
                    {lastAnswerResult === 'wrong' && <div className="flex items-center justify-center gap-2 flex-wrap"><XCircle className="w-5 h-5 shrink-0" /><span>{t('wrongAnswer', language)}</span><span className="text-green-300 font-bold">{getCorrectOptionText()}</span></div>}
                    {lastAnswerResult === 'timeout' && <div className="flex items-center justify-center gap-2 flex-wrap"><AlertCircle className="w-5 h-5 shrink-0" /><span>{t('timeoutAnswer', language)}</span><span className="text-green-300 font-bold">{getCorrectOptionText()}</span></div>}
                  </motion.div>
                )}
              </AnimatePresence>

              {isAnswerLocked && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex justify-center">
                  <Button onClick={nextQuestion} className="btn-blue-glow text-white font-bold px-10 py-5 rounded-xl text-base">
                    {currentQuestionIndex + 1 >= currentQuestions.length ? t('finishQuiz', language) : t('nextQuestion', language)}
                    <ChevronLeft className="w-4 h-4 mr-1" />
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    );
  }

  // RESULT PHASE
  if (quizPhase === 'result') {
    const percentage = currentQuestions.length > 0 ? Math.round((sessionCorrectCount / currentQuestions.length) * 100) : 0;
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
        <Card className="card-metallic text-center overflow-hidden rounded-2xl animate-pulse-glow">
          <div className="hero-gradient p-10">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.5 }}>
              <Trophy className="w-24 h-24 mx-auto text-yellow-400 mb-4 drop-shadow-lg" />
            </motion.div>
            <h2 className="text-3xl font-black text-white mb-2">{t('quizComplete', language)}</h2>
          </div>
          <CardContent className="p-8 space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <motion.p className="text-4xl font-black text-neon-blue" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }}>{sessionScore}</motion.p>
                <p className="text-sm text-muted-foreground mt-1">{t('yourScore', language)}</p>
              </div>
              <div className="text-center">
                <motion.p className="text-4xl font-black text-green-400" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }}>{sessionCorrectCount}</motion.p>
                <p className="text-sm text-muted-foreground mt-1">{t('correctCount', language)}</p>
              </div>
              <div className="text-center">
                <motion.p className="text-4xl font-black text-neon-red" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.7 }}>{currentQuestions.length}</motion.p>
                <p className="text-sm text-muted-foreground mt-1">{t('totalQuestions', language)}</p>
              </div>
            </div>
            <Progress value={percentage} className="h-4 rounded-full [&>div]:bg-neon-blue" />
            <p className="text-muted-foreground font-bold">{percentage}%</p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => { resetQuiz(); setQuizPhase('categories'); }} className="btn-blue-glow text-white font-bold rounded-xl px-8">
                <RefreshCw className="w-4 h-4 ml-2" />{t('playAgain', language)}
              </Button>
              <Button variant="outline" onClick={() => { resetQuiz(); setActiveTab('home'); }}
                className="border-red-glow/50 hover:bg-red-glow/10 text-red-light font-bold rounded-xl px-8">
                <HomeIcon className="w-4 h-4 ml-2" />{t('goHome', language)}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }
  return null;
}

// ============================================================
// LEADERBOARD TAB
// ============================================================
function LeaderboardTab() {
  const { language, player } = useAppStore();
  const [leaderboard, setLeaderboard] = useState<PlayerState[]>([]);
  const [playerRank, setPlayerRank] = useState<{ rank: number; totalScore: number; correctAnswers: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchLeaderboard(); if (player) fetchPlayerRank(); }, [player]);

  const fetchLeaderboard = async () => {
    try { const res = await fetch('/api/leaderboard'); setLeaderboard(await res.json()); } catch {} finally { setLoading(false); }
  };
  const fetchPlayerRank = async () => {
    if (!player) return;
    try { const res = await fetch(`/api/players?id=${player.id}`); const data = await res.json(); setPlayerRank({ rank: data.rank, totalScore: data.totalScore, correctAnswers: data.correctAnswers }); } catch {}
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-6 h-6 text-yellow-400 drop-shadow-lg" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-300" />;
    if (rank === 3) return <Medal className="w-6 h-6 text-amber-600" />;
    return <span className="w-6 h-6 flex items-center justify-center text-sm font-black text-muted-foreground">{rank}</span>;
  };

  const getRankCard = (rank: number) => {
    if (rank === 1) return 'bg-yellow-900/15 border-yellow-500/30 shadow-lg shadow-yellow-500/10';
    if (rank === 2) return 'bg-gray-800/30 border-gray-400/20';
    if (rank === 3) return 'bg-amber-900/15 border-amber-600/20';
    return 'card-blue-glow';
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-blue-red-shimmer">{t('top100', language)}</h2>
        <div className="divider-glow w-48 mx-auto" />
      </div>

      {player && playerRank && playerRank.rank > 100 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="card-blue-glow rounded-2xl animate-border-glow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full btn-blue-glow flex items-center justify-center overflow-hidden ring-2 ring-neon-blue/50">
                    {player.avatarType === 'emoji' ? <span className="text-xl">{player.avatarUrl}</span>
                    : player.avatarType === 'uploaded' && player.avatarUrl ? <img src={player.avatarUrl} alt="" className="w-full h-full object-cover" />
                    : <User className="w-6 h-6 text-white" />}
                  </div>
                  <div><p className="font-black">{player.name}</p><p className="text-xs text-muted-foreground">{t('notInTop100', language)}</p></div>
                </div>
                <div className="flex gap-4">
                  <div className="text-center"><p className="text-lg font-black text-neon-blue">#{playerRank.rank}</p><p className="text-xs text-muted-foreground">{t('rank', language)}</p></div>
                  <div className="text-center"><p className="text-lg font-black text-neon-red">{playerRank.totalScore}</p><p className="text-xs text-muted-foreground">{t('totalScore', language)}</p></div>
                  <div className="text-center"><p className="text-lg font-black text-green-400">{playerRank.correctAnswers}</p><p className="text-xs text-muted-foreground">{t('correct', language)}</p></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {loading ? (
        <div className="flex justify-center py-12"><RefreshCw className="w-8 h-8 animate-spin text-neon-blue" /></div>
      ) : leaderboard.length === 0 ? (
        <Card className="card-blue-glow rounded-2xl"><CardContent className="p-8 text-center"><Trophy className="w-12 h-12 mx-auto text-blue-light mb-3" /><p className="text-muted-foreground">هیچ یاریزانێک نییە</p></CardContent></Card>
      ) : (
        <div className="max-h-[60vh] overflow-y-auto overscroll-contain" style={{ WebkitOverflowScrolling: 'touch' }}>
          <div className="space-y-3">
            {leaderboard.map((p, idx) => (
              <motion.div key={p.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.03 }}>
                <Card className={`${getRankCard(idx + 1)} hover:scale-[1.02] transition-all duration-200 rounded-xl`}>
                  <CardContent className="p-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 flex-shrink-0 flex justify-center">{getRankIcon(idx + 1)}</div>
                      <div className="w-11 h-11 rounded-full btn-blue-glow flex items-center justify-center overflow-hidden flex-shrink-0 ring-1 ring-blue-glow/30">
                        {p.avatarType === 'emoji' ? <span className="text-xl">{p.avatarUrl}</span>
                        : p.avatarType === 'uploaded' && p.avatarUrl ? <img src={p.avatarUrl} alt="" className="w-full h-full object-cover" />
                        : <User className="w-5 h-5 text-white" />}
                      </div>
                      <div className="flex-1 min-w-0"><p className="font-bold truncate">{p.name}</p></div>
                      <div className="flex gap-2 flex-shrink-0">
                        <Badge className="bg-blue-deep/40 border border-blue-glow/30 text-neon-blue font-bold">{p.totalScore}</Badge>
                        <Badge className="bg-green-900/40 border border-green-500/30 text-green-400 font-bold">{p.correctAnswers}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <div className="text-center">
        <Button variant="ghost" onClick={() => useAppStore.getState().setActiveTab('home')} className="text-muted-foreground hover:text-blue-light">
          <ChevronRight className="w-4 h-4 ml-1" />{t('goHome', language)}
        </Button>
      </div>
    </motion.div>
  );
}

// ============================================================
// ADMIN PANEL
// ============================================================
function AdminPanel({ onClose }: { onClose: () => void }) {
  const { language, isAdminAuthenticated, setAdminAuthenticated } = useAppStore();
  const [password, setPassword] = useState('');
  const [adminView, setAdminView] = useState<'main' | 'addQuestion' | 'addCategory' | 'manageQuestions' | 'createAccount' | 'deleteAccount'>('main');
  const [categories, setCategories] = useState<CategoryState[]>([]);
  const [questions, setQuestions] = useState<(QuestionState & { category: CategoryState })[]>([]);
  const [loading, setLoading] = useState(false);
  const [qText, setQText] = useState(''); const [qTextKu, setQTextKu] = useState('');
  const [qOptionA, setQOptionA] = useState(''); const [qOptionAKu, setQOptionAKu] = useState('');
  const [qOptionB, setQOptionB] = useState(''); const [qOptionBKu, setQOptionBKu] = useState('');
  const [qOptionC, setQOptionC] = useState(''); const [qOptionCKu, setQOptionCKu] = useState('');
  const [qOptionD, setQOptionD] = useState(''); const [qOptionDKu, setQOptionDKu] = useState('');
  const [qCorrect, setQCorrect] = useState('A'); const [qCategory, setQCategory] = useState('');
  const [catName, setCatName] = useState(''); const [catNameKu, setCatNameKu] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Account management states
  const [accName, setAccName] = useState('');
  const [accPassword, setAccPassword] = useState('');
  const [accConfirmPassword, setAccConfirmPassword] = useState('');
  const [showAccPassword, setShowAccPassword] = useState(false);
  const [showAccConfirmPassword, setShowAccConfirmPassword] = useState(false);
  const [delAccName, setDelAccName] = useState('');
  const [delAccPassword, setDelAccPassword] = useState('');
  const [showDelAccPassword, setShowDelAccPassword] = useState(false);
  const [accounts, setAccounts] = useState<{ id: string; name: string; totalScore: number; correctAnswers: number; avatarUrl: string; avatarType: string }[]>([]);

  const ADMIN_PASSWORD = '00998877';

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) { setAdminAuthenticated(true); fetchCategories(); }
    else toast.error(t('wrongPassword', language));
  };

  const fetchCategories = async () => {
    try { const res = await fetch('/api/categories'); const data = await res.json(); setCategories(data); if (data.length > 0 && !qCategory) setQCategory(data[0].id); } catch {}
  };

  const fetchQuestions = async () => {
    try { const res = await fetch('/api/questions'); setQuestions(await res.json()); } catch {}
  };

  const handleAddQuestion = async () => {
    if (!qText || !qOptionA || !qOptionB || !qOptionC || !qOptionD || !qCategory) { toast.error('هەمی خانەکان پڕ بکەرەوە'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/questions', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: qText, textKu: qTextKu, optionA: qOptionA, optionAKu: qOptionAKu, optionB: qOptionB, optionBKu: qOptionBKu, optionC: qOptionC, optionCKu: qOptionCKu, optionD: qOptionD, optionDKu: qOptionDKu, correctAnswer: qCorrect, categoryId: qCategory }) });
      if (res.ok) { toast.success('پرسیار زێدە کرا'); setQText(''); setQTextKu(''); setQOptionA(''); setQOptionAKu(''); setQOptionB(''); setQOptionBKu(''); setQOptionC(''); setQOptionCKu(''); setQOptionD(''); setQOptionDKu(''); setQCorrect('A'); fetchCategories(); }
      else toast.error('کێشەیەک هات');
    } catch { toast.error('کێشەیەک هات'); } finally { setLoading(false); }
  };

  const handleAddCategory = async () => {
    if (!catName.trim()) { toast.error('ناوی جۆر بنووسە'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/categories', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: catName.trim(), nameKu: catNameKu.trim() }) });
      if (res.ok) { toast.success('جۆر زێدە کرا'); setCatName(''); setCatNameKu(''); setAdminView('main'); fetchCategories(); }
      else { const data = await res.json(); toast.error(data.error || 'کێشەیەک هات'); }
    } catch { toast.error('کێشەیەک هات'); } finally { setLoading(false); }
  };

  const handleDeleteQuestion = async (id: string) => {
    try { await fetch(`/api/questions?id=${id}`, { method: 'DELETE' }); toast.success('پرسیار ژێ چوو'); fetchQuestions(); fetchCategories(); } catch { toast.error('کێشەیەک هات'); }
  };

  const handleDeleteCategory = async (id: string) => {
    try { await fetch(`/api/categories?id=${id}`, { method: 'DELETE' }); toast.success('جۆر ژێ چوو'); fetchCategories(); } catch { toast.error('کێشەیەک هات'); }
  };

  const handleResetLeaderboard = async () => {
    setLoading(true);
    try {
      await fetch('/api/leaderboard?type=scores', { method: 'DELETE' });
      toast.success(language === 'badini' ? 'داتای Top پاک کرایەوە' : 'داتای Top پاک کرایەوە');
    } catch { toast.error('کێشەیەک هات'); } finally { setLoading(false); }
  };

  const handleCreateAccount = async () => {
    if (!accName.trim()) { toast.error(t('nameRequired', language)); return; }
    if (!accPassword.trim()) { toast.error(t('passwordRequired', language)); return; }
    if (accPassword !== accConfirmPassword) { toast.error(t('passwordMismatch', language)); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/players', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: accName.trim(), password: accPassword, avatarUrl: '', avatarType: 'default' }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || t('nameExists', language));
        return;
      }
      toast.success(t('createSuccess', language));
      setAccName(''); setAccPassword(''); setAccConfirmPassword('');
      fetchAccounts();
    } catch { toast.error('کێشەیەک هات'); } finally { setLoading(false); }
  };

  const handleAdminDeleteAccount = async () => {
    if (!delAccName.trim()) { toast.error(t('nameRequired', language)); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/players', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'adminDelete', name: delAccName.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'کێشەیەک هات');
        return;
      }
      toast.success(t('deleteSuccess', language));
      setDelAccName(''); setDelAccPassword('');
      fetchAccounts();
    } catch { toast.error('کێشەیەک هات'); } finally { setLoading(false); }
  };

  const fetchAccounts = async () => {
    try {
      const res = await fetch('/api/players', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'listAccounts' }),
      });
      const data = await res.json();
      if (Array.isArray(data)) setAccounts(data);
    } catch {}
  };

  // LOGIN VIEW
  if (!isAdminAuthenticated) {
    return (
      <div className="space-y-6 p-5">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Shield className="w-6 h-6 text-neon-red" />
          <h2 className="text-xl font-black text-blue-red-shimmer">{t('admin', language)}</h2>
          <Button variant="ghost" size="icon" className="mr-auto h-9 w-9" onClick={onClose}><X className="w-5 h-5" /></Button>
        </div>
        <div className="space-y-5 max-w-sm mx-auto">
          <div className="space-y-2">
            <Label className="text-sm text-red-light font-bold">{t('adminPassword', language)}</Label>
            <div className="relative">
              <Input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t('enterPassword', language)}
                className="bg-secondary/30 border-red-glow/30 focus:border-neon-red pr-10 h-12 text-base" onKeyDown={(e) => e.key === 'Enter' && handleLogin()} />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-blue-light transition-colors">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <Button onClick={handleLogin} className="w-full btn-red-glow text-white font-bold py-6 text-base"><LogIn className="w-5 h-5 ml-2" />{t('loginAdmin', language)}</Button>
        </div>
      </div>
    );
  }

  // MAIN VIEW - with Account Management at TOP
  if (adminView === 'main') {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-center gap-2 p-5 pb-3">
          <Shield className="w-6 h-6 text-neon-red" />
          <h2 className="text-xl font-black text-blue-red-shimmer">{t('admin', language)}</h2>
          <Button variant="ghost" size="icon" className="mr-auto h-9 w-9" onClick={onClose}><X className="w-5 h-5" /></Button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 pt-2 space-y-5">
          {/* === Account Management at TOP === */}
          <div className="space-y-3">
            <h3 className="font-black text-sm text-muted-foreground flex items-center gap-1.5"><Users className="w-4 h-4" />{t('allAccounts', language)}</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button onClick={() => { fetchAccounts(); setAdminView('createAccount'); }} className="btn-blue-glow text-white font-black text-sm h-12 rounded-2xl"><UserPlus className="w-5 h-5 ml-1" />{t('createAccount', language)}</Button>
              <Button onClick={() => { fetchAccounts(); setAdminView('deleteAccount'); }} className="btn-red-glow text-white font-black text-sm h-12 rounded-2xl"><Trash2 className="w-5 h-5 ml-1" />{t('deleteAccountAdmin', language)}</Button>
            </div>
          </div>

          <div className="divider-glow" />

          {/* Big Action Buttons */}
          <div className="space-y-3">
            <Button onClick={() => setAdminView('addCategory')} className="w-full btn-blue-glow text-white font-black text-base h-14 rounded-2xl shadow-lg shadow-blue-glow/20"><Plus className="w-6 h-6 ml-2" />{t('addCategory', language)}</Button>
            <Button onClick={() => { fetchCategories(); setAdminView('addQuestion'); }} className="w-full btn-red-glow text-white font-black text-base h-14 rounded-2xl shadow-lg shadow-red-glow/20" disabled={categories.length === 0}><Plus className="w-6 h-6 ml-2" />{t('addQuestion', language)}</Button>
            <Button onClick={() => { fetchQuestions(); setAdminView('manageQuestions'); }} variant="outline" className="w-full border-blue-glow/30 hover:bg-blue-glow/10 text-blue-light font-bold text-sm h-12 rounded-2xl">{t('manageQuestions', language)}</Button>
            <Button onClick={handleResetLeaderboard} disabled={loading} variant="outline" className="w-full border-red-glow/30 hover:bg-red-glow/10 text-red-light font-bold text-sm h-12 rounded-2xl"><Trash2 className="w-5 h-5 ml-2" />{language === 'badini' ? 'پاککردنەوەی Top' : 'پاککردنەوەی Top'}</Button>
          </div>

          {/* Categories List */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-muted-foreground">{t('category', language)}</h3>
            {categories.length === 0 ? <p className="text-sm text-muted-foreground">{t('noCategories', language)}</p> : (
              <div className="space-y-2">{categories.map((cat) => (
                <div key={cat.id} className="flex items-center justify-between bg-secondary/20 rounded-xl p-3 border border-blue-glow/10">
                  <div><p className="font-medium text-sm">{cat.name}</p>{cat.nameKu && <p className="text-xs text-muted-foreground">{cat.nameKu}</p>}</div>
                  <div className="flex items-center gap-2"><Badge className="bg-blue-deep/40 border border-blue-glow/30 text-neon-blue text-xs">{cat._count?.questions || 0}</Badge>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-red-500/20 text-red-400" onClick={() => handleDeleteCategory(cat.id)}><Trash2 className="w-4 h-4" /></Button></div>
                </div>
              ))}</div>
            )}
          </div>
          <Button variant="ghost" onClick={() => { setAdminAuthenticated(false); onClose(); }} className="w-full text-muted-foreground hover:text-red-400 text-sm"><LogOut className="w-4 h-4 ml-2" />{t('logout', language)}</Button>
        </div>
      </div>
    );
  }

  // CREATE ACCOUNT VIEW
  if (adminView === 'createAccount') {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 p-5 pb-3 shrink-0 border-b border-blue-glow/10">
          <Button variant="ghost" size="icon" onClick={() => setAdminView('main')} className="h-9 w-9"><ChevronRight className="w-5 h-5" /></Button>
          <h3 className="font-black text-lg text-blue-light">{t('createAccount', language)}</h3>
          <Button variant="ghost" size="icon" className="mr-auto h-9 w-9" onClick={onClose}><X className="w-5 h-5" /></Button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 pt-4 space-y-4 overscroll-contain" style={{ WebkitOverflowScrolling: 'touch' }}>
          {/* Account Name */}
          <div className="space-y-2">
            <Label className="text-sm text-blue-light font-bold">{t('accountName', language)}</Label>
            <Input
              value={accName}
              onChange={(e) => setAccName(e.target.value)}
              placeholder={t('enterName', language)}
              className="bg-secondary/30 border-blue-glow/20 focus:border-neon-blue h-12 text-base"
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label className="text-sm text-blue-light font-bold">{t('accountPassword', language)}</Label>
            <div className="relative">
              <Input
                type={showAccPassword ? 'text' : 'password'}
                value={accPassword}
                onChange={(e) => setAccPassword(e.target.value)}
                placeholder={t('enterPassword', language)}
                className="bg-secondary/30 border-blue-glow/20 focus:border-neon-blue h-12 text-base pr-10"
              />
              <button
                type="button"
                onClick={() => setShowAccPassword(!showAccPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-blue-light transition-colors"
              >
                {showAccPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <Label className="text-sm text-blue-light font-bold">{t('confirmAccountPassword', language)}</Label>
            <div className="relative">
              <Input
                type={showAccConfirmPassword ? 'text' : 'password'}
                value={accConfirmPassword}
                onChange={(e) => setAccConfirmPassword(e.target.value)}
                placeholder={t('enterConfirmPassword', language)}
                className="bg-secondary/30 border-blue-glow/20 focus:border-neon-blue h-12 text-base pr-10"
              />
              <button
                type="button"
                onClick={() => setShowAccConfirmPassword(!showAccConfirmPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-blue-light transition-colors"
              >
                {showAccConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Existing Accounts List */}
          {accounts.length > 0 && (
            <div className="space-y-2 pt-2">
              <h4 className="text-sm font-bold text-muted-foreground">{t('allAccounts', language)} ({accounts.length})</h4>
              <div className="space-y-1.5 max-h-[30vh] overflow-y-auto">
                {accounts.map((acc) => (
                  <div key={acc.id} className="flex items-center gap-2 bg-secondary/15 rounded-lg p-2.5 border border-blue-glow/10">
                    <div className="w-8 h-8 rounded-full bg-blue-glow/20 flex items-center justify-center text-sm overflow-hidden ring-1 ring-blue-glow/30">
                      {acc.avatarType === 'emoji' ? <span className="text-base">{acc.avatarUrl}</span>
                      : acc.avatarType === 'uploaded' && acc.avatarUrl ? <img src={acc.avatarUrl} alt="" className="w-full h-full object-cover" />
                      : <User className="w-4 h-4 text-white/60" />}
                    </div>
                    <span className="flex-1 text-sm font-medium truncate">{acc.name}</span>
                    <Badge className="bg-blue-deep/40 border border-blue-glow/30 text-neon-blue text-[10px] px-1.5">{acc.totalScore}</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="p-5 pt-3 border-t border-blue-glow/10 shrink-0">
          <Button onClick={handleCreateAccount} disabled={loading} className="w-full btn-blue-glow text-white font-black rounded-2xl h-14 text-base shadow-lg shadow-blue-glow/20">
            {loading ? <RefreshCw className="w-5 h-5 ml-2 animate-spin" /> : <UserPlus className="w-5 h-5 ml-2" />}{t('createAccount', language)}
          </Button>
          <Button variant="ghost" onClick={() => setAdminView('main')} className="w-full mt-2 text-muted-foreground hover:text-blue-light text-sm h-10">{t('cancel', language)}</Button>
        </div>
      </div>
    );
  }

  // DELETE ACCOUNT VIEW
  if (adminView === 'deleteAccount') {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 p-5 pb-3 shrink-0 border-b border-red-glow/10">
          <Button variant="ghost" size="icon" onClick={() => setAdminView('main')} className="h-9 w-9"><ChevronRight className="w-5 h-5" /></Button>
          <h3 className="font-black text-lg text-red-light">{t('deleteAccountAdmin', language)}</h3>
          <Button variant="ghost" size="icon" className="mr-auto h-9 w-9" onClick={onClose}><X className="w-5 h-5" /></Button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 pt-4 space-y-4 overscroll-contain" style={{ WebkitOverflowScrolling: 'touch' }}>
          {/* Account Name */}
          <div className="space-y-2">
            <Label className="text-sm text-red-light font-bold">{t('accountName', language)}</Label>
            <Input
              value={delAccName}
              onChange={(e) => setDelAccName(e.target.value)}
              placeholder={t('enterName', language)}
              className="bg-secondary/30 border-red-glow/20 focus:border-neon-red h-12 text-base"
            />
          </div>

          {/* Password (optional verification) */}
          <div className="space-y-2">
            <Label className="text-sm text-red-light font-bold">{t('accountPassword', language)}</Label>
            <div className="relative">
              <Input
                type={showDelAccPassword ? 'text' : 'password'}
                value={delAccPassword}
                onChange={(e) => setDelAccPassword(e.target.value)}
                placeholder={t('enterPassword', language)}
                className="bg-secondary/30 border-red-glow/20 focus:border-neon-red h-12 text-base pr-10"
              />
              <button
                type="button"
                onClick={() => setShowDelAccPassword(!showDelAccPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-red-light transition-colors"
              >
                {showDelAccPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Existing Accounts List - with quick delete */}
          {accounts.length > 0 && (
            <div className="space-y-2 pt-2">
              <h4 className="text-sm font-bold text-muted-foreground">{t('allAccounts', language)} ({accounts.length})</h4>
              <div className="space-y-1.5 max-h-[35vh] overflow-y-auto">
                {accounts.map((acc) => (
                  <div key={acc.id} className="flex items-center gap-2 bg-secondary/15 rounded-lg p-2.5 border border-red-glow/10">
                    <div className="w-8 h-8 rounded-full bg-red-glow/20 flex items-center justify-center text-sm overflow-hidden ring-1 ring-red-glow/30">
                      {acc.avatarType === 'emoji' ? <span className="text-base">{acc.avatarUrl}</span>
                      : acc.avatarType === 'uploaded' && acc.avatarUrl ? <img src={acc.avatarUrl} alt="" className="w-full h-full object-cover" />
                      : <User className="w-4 h-4 text-white/60" />}
                    </div>
                    <span className="flex-1 text-sm font-medium truncate">{acc.name}</span>
                    <Badge className="bg-blue-deep/40 border border-blue-glow/30 text-neon-blue text-[10px] px-1.5">{acc.totalScore}</Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 hover:bg-red-500/20 text-red-400 shrink-0"
                      onClick={async () => {
                        try {
                          const res = await fetch('/api/players', {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ action: 'adminDelete', name: acc.name }),
                          });
                          if (res.ok) {
                            toast.success(t('deleteSuccess', language));
                            fetchAccounts();
                          } else {
                            const data = await res.json();
                            toast.error(data.error || 'کێشەیەک هات');
                          }
                        } catch { toast.error('کێشەیەک هات'); }
                      }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {accounts.length === 0 && (
            <p className="text-center text-muted-foreground py-4">{t('noAccounts', language)}</p>
          )}
        </div>
        <div className="p-5 pt-3 border-t border-red-glow/10 shrink-0">
          <Button onClick={handleAdminDeleteAccount} disabled={loading} className="w-full btn-red-glow text-white font-black rounded-2xl h-14 text-base shadow-lg shadow-red-glow/20">
            {loading ? <RefreshCw className="w-5 h-5 ml-2 animate-spin" /> : <Trash2 className="w-5 h-5 ml-2" />}{t('deleteAccountAdmin', language)}
          </Button>
          <Button variant="ghost" onClick={() => setAdminView('main')} className="w-full mt-2 text-muted-foreground hover:text-red-light text-sm h-10">{t('cancel', language)}</Button>
        </div>
      </div>
    );
  }

  // ADD CATEGORY VIEW
  if (adminView === 'addCategory') {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 p-5 pb-3">
          <Button variant="ghost" size="icon" onClick={() => setAdminView('main')} className="h-9 w-9"><ChevronRight className="w-5 h-5" /></Button>
          <h3 className="font-black text-lg text-blue-light">{t('addCategory', language)}</h3>
          <Button variant="ghost" size="icon" className="mr-auto h-9 w-9" onClick={onClose}><X className="w-5 h-5" /></Button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 pt-2 space-y-4">
          <div className="space-y-2"><Label className="text-sm text-blue-light font-bold">{t('categoryName', language)} (بادینی)</Label><Input value={catName} onChange={(e) => setCatName(e.target.value)} placeholder={t('categoryName', language)} className="bg-secondary/30 border-blue-glow/20 focus:border-neon-blue h-12 text-base" /></div>
          <div className="space-y-2"><Label className="text-sm text-blue-light font-bold">{t('categoryName', language)} (سورانی)</Label><Input value={catNameKu} onChange={(e) => setCatNameKu(e.target.value)} placeholder={t('categoryName', language)} className="bg-secondary/30 border-blue-glow/20 focus:border-neon-blue h-12 text-base" /></div>
        </div>
        <div className="p-5 pt-3 border-t border-blue-glow/10">
          <div className="flex gap-2"><Button onClick={handleAddCategory} disabled={loading} className="flex-1 btn-blue-glow text-white font-bold rounded-xl h-12 text-base"><Plus className="w-5 h-5 ml-2" />{t('addCategory', language)}</Button><Button variant="outline" onClick={() => setAdminView('main')} className="rounded-xl h-12">{t('cancel', language)}</Button></div>
        </div>
      </div>
    );
  }

  // ADD QUESTION VIEW - Full spacious form
  if (adminView === 'addQuestion') {
    return (
      <div className="flex flex-col h-full">
        {/* Fixed Header */}
        <div className="flex items-center gap-2 p-5 pb-3 shrink-0 border-b border-blue-glow/10">
          <Button variant="ghost" size="icon" onClick={() => setAdminView('main')} className="h-9 w-9"><ChevronRight className="w-5 h-5" /></Button>
          <h3 className="font-black text-lg text-red-light">{t('addQuestion', language)}</h3>
          <Button variant="ghost" size="icon" className="mr-auto h-9 w-9" onClick={onClose}><X className="w-5 h-5" /></Button>
        </div>

        {/* Scrollable Form Content - spacious with bigger inputs */}
        <div className="flex-1 overflow-y-auto p-5 pt-4 space-y-4 overscroll-contain" style={{ WebkitOverflowScrolling: 'touch' }}>
          {/* Category Selector */}
          <div className="space-y-2">
            <Label className="text-sm text-blue-light font-bold">{t('category', language)}</Label>
            <Select value={qCategory} onValueChange={setQCategory}>
              <SelectTrigger className="bg-secondary/30 border-blue-glow/20 h-12 text-base"><SelectValue /></SelectTrigger>
              <SelectContent className="z-[200]">{categories.map((cat) => <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>

          {/* Question Text - bigger textareas */}
          <div className="space-y-2 p-4 bg-blue-deep/20 rounded-2xl border border-blue-glow/20">
            <Label className="text-sm text-blue-light font-bold">{t('questionText', language)} (بادینی)</Label>
            <Textarea value={qText} onChange={(e) => setQText(e.target.value)} className="bg-secondary/30 border-blue-glow/20 min-h-[80px] text-base" placeholder="پرسیارەکە بنووسە..." />
          </div>
          <div className="space-y-2 p-4 bg-blue-deep/20 rounded-2xl border border-blue-glow/20">
            <Label className="text-sm text-blue-light font-bold">{t('questionText', language)} (سورانی)</Label>
            <Textarea value={qTextKu} onChange={(e) => setQTextKu(e.target.value)} className="bg-secondary/30 border-blue-glow/20 min-h-[80px] text-base" placeholder="پرسیارەکە بنووسە..." />
          </div>

          {/* Options A, B, C, D - BIGGER with blue/red colors */}
          <div className="space-y-3">
            <Label className="text-sm font-black text-neon-blue">{language === 'badini' ? 'هەڵبژاردن' : 'هەڵبژاردن'}</Label>
            {(['A', 'B', 'C', 'D'] as const).map((opt) => {
              const optLabels: Record<string, string> = { A: '١', B: '٢', C: '٣', D: '٤' };
              const isBlue = opt === 'A' || opt === 'C';
              const optColors: Record<string, string> = {
                A: 'border-blue-glow/40 bg-blue-deep/20',
                B: 'border-red-glow/40 bg-red-deep/20',
                C: 'border-blue-glow/40 bg-blue-deep/20',
                D: 'border-red-glow/40 bg-red-deep/20',
              };
              const optBadgeColors: Record<string, string> = {
                A: 'btn-blue-glow',
                B: 'btn-red-glow',
                C: 'btn-blue-glow',
                D: 'btn-red-glow',
              };
              return (
                <div key={opt} className={`p-4 rounded-2xl border ${optColors[opt]} space-y-2`}>
                  <div className="flex items-center gap-2">
                    <span className={`w-9 h-9 rounded-xl ${optBadgeColors[opt]} flex items-center justify-center text-sm font-black text-white`}>{optLabels[opt]}</span>
                    <Label className="text-sm font-black text-foreground">{t(`option${opt}` as 'optionA' | 'optionB' | 'optionC' | 'optionD', language)} ({opt})</Label>
                  </div>
                  <Input value={opt === 'A' ? qOptionA : opt === 'B' ? qOptionB : opt === 'C' ? qOptionC : qOptionD}
                    onChange={(e) => { if (opt === 'A') setQOptionA(e.target.value); else if (opt === 'B') setQOptionB(e.target.value); else if (opt === 'C') setQOptionC(e.target.value); else setQOptionD(e.target.value); }}
                    placeholder="بادینی" className={`bg-secondary/30 ${isBlue ? 'border-blue-glow/20 focus:border-neon-blue' : 'border-red-glow/20 focus:border-neon-red'} h-11 text-base`} />
                  <Input value={opt === 'A' ? qOptionAKu : opt === 'B' ? qOptionBKu : opt === 'C' ? qOptionCKu : qOptionDKu}
                    onChange={(e) => { if (opt === 'A') setQOptionAKu(e.target.value); else if (opt === 'B') setQOptionBKu(e.target.value); else if (opt === 'C') setQOptionCKu(e.target.value); else setQOptionDKu(e.target.value); }}
                    placeholder="سورانی" className={`bg-secondary/30 ${isBlue ? 'border-blue-glow/20 focus:border-neon-blue' : 'border-red-glow/20 focus:border-neon-red'} h-11 text-base`} />
                </div>
              );
            })}
          </div>

          {/* Correct Answer Selector - blue/red colors */}
          <div className="space-y-2 p-4 bg-secondary/20 rounded-2xl border border-blue-glow/20">
            <Label className="text-sm font-black text-red-light">{t('correctOption', language)}</Label>
            <div className="grid grid-cols-4 gap-2">
              {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                const isBlue = opt === 'A' || opt === 'C';
                const optLabels: Record<string, string> = { A: '١', B: '٢', C: '٣', D: '٤' };
                return (
                  <button key={opt} type="button"
                    onClick={() => setQCorrect(opt)}
                    className={`h-12 rounded-xl font-black text-base transition-all duration-200 ${
                      qCorrect === opt
                        ? isBlue ? 'btn-blue-glow text-white shadow-lg shadow-blue-glow/30 scale-105' : 'btn-red-glow text-white shadow-lg shadow-red-glow/30 scale-105'
                        : isBlue ? 'bg-secondary/30 border border-blue-glow/20 text-blue-light hover:bg-blue-glow/10 hover:border-blue-glow/40'
                        : 'bg-secondary/30 border border-red-glow/20 text-red-light hover:bg-red-glow/10 hover:border-red-glow/40'
                    }`}>
                    {optLabels[opt]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Fixed Footer with BIG Save Button */}
        <div className="p-5 pt-3 border-t border-blue-glow/10 shrink-0">
          <Button onClick={handleAddQuestion} disabled={loading} className="w-full btn-red-glow text-white font-black rounded-2xl h-14 text-base shadow-lg shadow-red-glow/20">
            {loading ? <RefreshCw className="w-5 h-5 ml-2 animate-spin" /> : <Plus className="w-5 h-5 ml-2" />}{t('addQuestion', language)}
          </Button>
          <Button variant="ghost" onClick={() => setAdminView('main')} className="w-full mt-2 text-muted-foreground hover:text-blue-light text-sm h-10">{t('cancel', language)}</Button>
        </div>
      </div>
    );
  }

  // MANAGE QUESTIONS VIEW
  if (adminView === 'manageQuestions') {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 p-5 pb-3 shrink-0">
          <Button variant="ghost" size="icon" onClick={() => setAdminView('main')} className="h-9 w-9"><ChevronRight className="w-5 h-5" /></Button>
          <h3 className="font-black text-lg text-blue-light">{t('manageQuestions', language)}</h3>
          <Button variant="ghost" size="icon" className="mr-auto h-9 w-9" onClick={onClose}><X className="w-5 h-5" /></Button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 pt-2 space-y-2 overscroll-contain" style={{ WebkitOverflowScrolling: 'touch' }}>
          {questions.length === 0 ? <p className="text-center text-muted-foreground py-8">هیچ پرسیارێک نییە</p> : (
            <div className="space-y-2">{questions.map((q) => (
              <div key={q.id} className="flex items-start justify-between gap-2 bg-secondary/15 rounded-xl p-3 border border-blue-glow/10">
                <div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{q.text}</p><p className="text-xs text-muted-foreground">{q.category?.name || ''} - {t('correctOption', language)}: {q.correctAnswer}</p></div>
                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 hover:bg-red-500/20 text-red-400" onClick={() => handleDeleteQuestion(q.id)}><Trash2 className="w-4 h-4" /></Button>
              </div>
            ))}</div>
          )}
        </div>
      </div>
    );
  }
  return null;
}

// ============================================================
// FOOTER COMPONENT
// ============================================================
function Footer() {
  const { language } = useAppStore();

  return (
    <footer className="mt-auto border-t border-blue-glow/15 glass-effect">
      <div className="container mx-auto px-4 max-w-5xl py-4">
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground font-medium">© 7S SQUAD PSYAR</p>
          <a href="https://discord.gg/YAeYJPwYG" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[#5865F2]/10 hover:bg-[#5865F2]/20 border border-[#5865F2]/30 transition-all group shadow-lg shadow-[#5865F2]/5 hover:shadow-[#5865F2]/15">
            <MessageCircle className="w-4 h-4 text-[#5865F2] group-hover:scale-110 transition-transform" />
            <span className="text-sm text-[#5865F2] font-bold">{t('discordJoin', language)}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
