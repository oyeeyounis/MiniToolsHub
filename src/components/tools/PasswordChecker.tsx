import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, Copy, RefreshCw, Check, X } from 'lucide-react';
import { useClipboard } from '@/hooks/useClipboard';

interface PasswordCriteria {
  label: string;
  test: (pwd: string) => boolean;
}

const criteria: PasswordCriteria[] = [
  { label: 'At least 8 characters', test: (pwd) => pwd.length >= 8 },
  { label: 'At least 12 characters (recommended)', test: (pwd) => pwd.length >= 12 },
  { label: 'Contains uppercase letter', test: (pwd) => /[A-Z]/.test(pwd) },
  { label: 'Contains lowercase letter', test: (pwd) => /[a-z]/.test(pwd) },
  { label: 'Contains number', test: (pwd) => /\d/.test(pwd) },
  { label: 'Contains special character', test: (pwd) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd) },
];

type Strength = 'weak' | 'fair' | 'good' | 'strong';

function calculateStrength(password: string): { strength: Strength; score: number } {
  let score = 0;
  
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) score += 1;

  let strength: Strength;
  if (score <= 2) strength = 'weak';
  else if (score <= 3) strength = 'fair';
  else if (score <= 4) strength = 'good';
  else strength = 'strong';

  return { strength, score: (score / 6) * 100 };
}

function generatePassword(): string {
  const length = 16;
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  const all = uppercase + lowercase + numbers + symbols;
  
  let password = '';
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];
  
  for (let i = 4; i < length; i++) {
    password += all[Math.floor(Math.random() * all.length)];
  }
  
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

const strengthConfig: Record<Strength, { color: string; label: string; bgColor: string }> = {
  weak: { color: 'text-red-500', label: 'Weak', bgColor: 'bg-red-500' },
  fair: { color: 'text-orange-500', label: 'Fair', bgColor: 'bg-orange-500' },
  good: { color: 'text-yellow-500', label: 'Good', bgColor: 'bg-yellow-500' },
  strong: { color: 'text-green-500', label: 'Strong', bgColor: 'bg-green-500' },
};

export function PasswordChecker() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { copied, copy } = useClipboard();

  const { strength, score } = useMemo(() => calculateStrength(password), [password]);
  const strengthInfo = strengthConfig[strength];

  const handleGenerate = () => {
    setPassword(generatePassword());
  };

  const handleCopy = () => {
    if (password) {
      copy(password);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Check Password Strength</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pr-24"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleGenerate}
              className="flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Generate
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              disabled={!password}
              className="flex items-center gap-2"
            >
              <Copy className="h-4 w-4" />
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>

          {password && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Strength</span>
                <span className={`text-sm font-medium ${strengthInfo.color}`}>
                  {strengthInfo.label}
                </span>
              </div>
              <Progress value={score} className="h-2" />
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Password Requirements</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {criteria.map((criterion) => {
              const passed = criterion.test(password);
              return (
                <li
                  key={criterion.label}
                  className={`flex items-center gap-2 text-sm ${
                    password
                      ? passed
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-muted-foreground'
                      : 'text-muted-foreground'
                  }`}
                >
                  {password && passed ? (
                    <Check className="h-4 w-4 flex-shrink-0" />
                  ) : password ? (
                    <X className="h-4 w-4 flex-shrink-0" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border border-muted-foreground flex-shrink-0" />
                  )}
                  {criterion.label}
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
