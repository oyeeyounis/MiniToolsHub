import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { WordCounter } from '@/components/tools/WordCounter';
import { PasswordChecker } from '@/components/tools/PasswordChecker';
import { TextFormatter } from '@/components/tools/TextFormatter';
import { EmojiPicker } from '@/components/tools/EmojiPicker';
import { useDarkMode } from '@/hooks/useDarkMode';
import { useToast } from '@/hooks/useToast';
import {
  FileText,
  Lock,
  Type,
  Smile,
  Moon,
  Sun,
  Wrench,
  Github,
  ExternalLink,
} from 'lucide-react';
import './App.css';

interface Tool {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  component: React.ComponentType;
}

const tools: Tool[] = [
  {
    id: 'word-counter',
    title: 'Word Counter',
    description: 'Count words, characters, sentences, and paragraphs in real-time',
    icon: FileText,
    component: WordCounter,
  },
  {
    id: 'password-checker',
    title: 'Password Checker',
    description: 'Analyze password strength and generate secure passwords',
    icon: Lock,
    component: PasswordChecker,
  },
  {
    id: 'text-formatter',
    title: 'Text Formatter',
    description: 'Convert text case and remove extra spaces',
    icon: Type,
    component: TextFormatter,
  },
  {
    id: 'emoji-picker',
    title: 'Emoji Picker',
    description: 'Browse and copy emojis by category or search',
    icon: Smile,
    component: EmojiPicker,
  },
];

function HomePage({ onToolSelect }: { onToolSelect: (toolId: string) => void }) {
  return (
    <div className="space-y-8">
      <section className="text-center py-12 md:py-16">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
          <Wrench className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Mini Tools Hub
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A collection of free, fast, and easy-to-use online tools for everyday tasks.
          No ads, no tracking, just useful utilities.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6 text-center">Available Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tools.map((tool) => (
            <Card
              key={tool.id}
              className="card-hover cursor-pointer"
              onClick={() => onToolSelect(tool.id)}
            >
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10">
                  <tool.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{tool.title}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </div>
                <ExternalLink className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="text-center py-8">
        <p className="text-sm text-muted-foreground">
          Built with React, TypeScript, and Tailwind CSS
        </p>
      </section>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const { isDark, toggle } = useDarkMode();
  const { toasts, removeToast } = useToast();

  const handleToolSelect = (toolId: string) => {
    setActiveTab(toolId);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 font-bold text-xl hover:text-primary transition-colors"
          >
            <Wrench className="h-6 w-6" />
            <span className="hidden sm:inline">Mini Tools Hub</span>
          </button>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <div className="flex items-center gap-2">
              <Sun className="h-4 w-4 text-muted-foreground" />
              <Switch checked={isDark} onCheckedChange={toggle} />
              <Moon className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="flex flex-wrap h-auto gap-2 mb-8 justify-start">
            <TabsTrigger value="home" className="flex items-center gap-2">
              <Wrench className="h-4 w-4" />
              Home
            </TabsTrigger>
            {tools.map((tool) => (
              <TabsTrigger
                key={tool.id}
                value={tool.id}
                className="flex items-center gap-2"
              >
                <tool.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tool.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="home" className="mt-0">
            <HomePage onToolSelect={handleToolSelect} />
          </TabsContent>

          {tools.map((tool) => (
            <TabsContent key={tool.id} value={tool.id} className="mt-0">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                    <tool.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">{tool.title}</h1>
                    <p className="text-sm text-muted-foreground">{tool.description}</p>
                  </div>
                </div>
                <tool.component />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Mini Tools Hub. Free and open source.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast-enter flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg ${
              toast.type === 'success'
                ? 'bg-green-500 text-white'
                : toast.type === 'error'
                ? 'bg-red-500 text-white'
                : 'bg-primary text-primary-foreground'
            }`}
            onClick={() => removeToast(toast.id)}
          >
            {toast.type === 'success' && <Check className="h-4 w-4" />}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Check icon for toast
function Check({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default App;
