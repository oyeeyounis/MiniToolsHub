import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, Trash2, Type, Space, AlignLeft, AlignCenter } from 'lucide-react';
import { useClipboard } from '@/hooks/useClipboard';

type CaseType = 'upper' | 'lower' | 'sentence' | 'title' | 'camel' | 'kebab' | 'snake';

interface FormatOption {
  id: CaseType;
  label: string;
  icon: React.ElementType;
}

const formatOptions: FormatOption[] = [
  { id: 'upper', label: 'UPPERCASE', icon: Type },
  { id: 'lower', label: 'lowercase', icon: AlignLeft },
  { id: 'sentence', label: 'Sentence case', icon: AlignCenter },
  { id: 'title', label: 'Title Case', icon: Type },
  { id: 'camel', label: 'camelCase', icon: AlignLeft },
  { id: 'kebab', label: 'kebab-case', icon: AlignLeft },
  { id: 'snake', label: 'snake_case', icon: AlignLeft },
];

function formatText(text: string, format: CaseType): string {
  switch (format) {
    case 'upper':
      return text.toUpperCase();
    case 'lower':
      return text.toLowerCase();
    case 'sentence':
      return text.toLowerCase().replace(/(^\n?\s*\w|[.!?]\s*\w)/g, (match) => match.toUpperCase());
    case 'title':
      return text.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
    case 'camel':
      return text
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, char) => char.toUpperCase())
        .replace(/^./, (char) => char.toLowerCase());
    case 'kebab':
      return text
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    case 'snake':
      return text
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
    default:
      return text;
  }
}

function removeExtraSpaces(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function removeAllSpaces(text: string): string {
  return text.replace(/\s+/g, '');
}

function removeLineBreaks(text: string): string {
  return text.replace(/[\r\n]+/g, ' ').trim();
}

export function TextFormatter() {
  const [text, setText] = useState('');
  const { copied, copy } = useClipboard();

  const handleFormat = (format: CaseType) => {
    setText((prev) => formatText(prev, format));
  };

  const handleRemoveExtraSpaces = () => {
    setText((prev) => removeExtraSpaces(prev));
  };

  const handleRemoveAllSpaces = () => {
    setText((prev) => removeAllSpaces(prev));
  };

  const handleRemoveLineBreaks = () => {
    setText((prev) => removeLineBreaks(prev));
  };

  const handleCopy = () => {
    copy(text);
  };

  const handleClear = () => {
    setText('');
  };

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
          <div className="flex flex-wrap gap-2">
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

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Case Conversion</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {formatOptions.map((option) => (
              <Button
                key={option.id}
                variant="outline"
                size="sm"
                onClick={() => handleFormat(option.id)}
                disabled={!text}
                className="flex items-center gap-2 justify-start"
              >
                <option.icon className="h-4 w-4" />
                {option.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Space Removal</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRemoveExtraSpaces}
              disabled={!text}
              className="flex items-center gap-2"
            >
              <Space className="h-4 w-4" />
              Remove Extra Spaces
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRemoveAllSpaces}
              disabled={!text}
              className="flex items-center gap-2"
            >
              <Space className="h-4 w-4" />
              Remove All Spaces
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRemoveLineBreaks}
              disabled={!text}
              className="flex items-center gap-2"
            >
              <Space className="h-4 w-4" />
              Remove Line Breaks
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
