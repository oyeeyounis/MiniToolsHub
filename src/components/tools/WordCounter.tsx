import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { FileText, Type, AlignLeft, AlignJustify, Copy, Trash2 } from 'lucide-react';
import { useClipboard } from '@/hooks/useClipboard';

interface Stats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
}

function analyzeText(text: string): Stats {
  const trimmed = text.trim();
  
  return {
    words: trimmed ? trimmed.split(/\s+/).length : 0,
    characters: text.length,
    charactersNoSpaces: text.replace(/\s/g, '').length,
    sentences: trimmed ? trimmed.split(/[.!?]+/).filter(s => s.trim()).length : 0,
    paragraphs: trimmed ? trimmed.split(/\n\s*\n/).filter(p => p.trim()).length : 0,
  };
}

export function WordCounter() {
  const [text, setText] = useState('');
  const { copied, copy } = useClipboard();

  const stats = useMemo(() => analyzeText(text), [text]);

  const handleCopy = () => {
    copy(text);
  };

  const handleClear = () => {
    setText('');
  };

  const statItems = [
    { label: 'Words', value: stats.words, icon: FileText },
    { label: 'Characters', value: stats.characters, icon: Type },
    { label: 'Characters (no spaces)', value: stats.charactersNoSpaces, icon: Type },
    { label: 'Sentences', value: stats.sentences, icon: AlignLeft },
    { label: 'Paragraphs', value: stats.paragraphs, icon: AlignJustify },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Enter your text</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Type or paste your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[200px] resize-y font-mono text-base"
          />
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              disabled={!text}
              className="flex items-center gap-2"
            >
              <Copy className="h-4 w-4" />
              {copied ? 'Copied!' : 'Copy'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleClear}
              disabled={!text}
              className="flex items-center gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {statItems.map((item) => (
          <Card key={item.label} className="card-hover">
            <CardContent className="p-4 text-center">
              <item.icon className="h-5 w-5 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold text-foreground">{item.value.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground mt-1">{item.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
