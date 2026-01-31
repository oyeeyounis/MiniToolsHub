import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search } from 'lucide-react';
import { useClipboard } from '@/hooks/useClipboard';
import { emojis, emojiCategories, type Emoji as EmojiType } from '@/data/emojis';
import { useToast } from '@/hooks/useToast';

export function EmojiPicker() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('smileys');
  const [recentEmojis, setRecentEmojis] = useState<string[]>([]);
  const { copy } = useClipboard();
  const { addToast } = useToast();

  const filteredEmojis = useMemo(() => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return emojis.filter(
        (emoji) =>
          emoji.name.toLowerCase().includes(query) ||
          emoji.category.toLowerCase().includes(query)
      );
    }
    return emojis.filter((emoji) => emoji.category === activeCategory);
  }, [searchQuery, activeCategory]);

  const handleEmojiClick = (emoji: EmojiType) => {
    copy(emoji.emoji);
    addToast(`Copied ${emoji.emoji} to clipboard!`, 'success');
    
    setRecentEmojis((prev) => {
      const newRecent = [emoji.emoji, ...prev.filter((e) => e !== emoji.emoji)].slice(0, 20);
      return newRecent;
    });
  };

  const recentEmojiItems = useMemo(() => {
    return recentEmojis
      .map((emojiChar) => emojis.find((e) => e.emoji === emojiChar))
      .filter((e): e is EmojiType => e !== undefined);
  }, [recentEmojis]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Search Emojis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search emojis by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {!searchQuery && recentEmojis.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Recently Used</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="emoji-grid">
              {recentEmojiItems.map((emoji) => (
                <Button
                  key={`recent-${emoji.emoji}`}
                  variant="outline"
                  size="icon"
                  className="h-12 w-12 text-2xl hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={() => handleEmojiClick(emoji)}
                  title={emoji.name}
                >
                  {emoji.emoji}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">
            {searchQuery ? 'Search Results' : 'Browse by Category'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!searchQuery ? (
            <Tabs value={activeCategory} onValueChange={setActiveCategory}>
              <TabsList className="flex flex-wrap h-auto gap-1 mb-4">
                {emojiCategories.map((cat) => (
                  <TabsTrigger
                    key={cat.id}
                    value={cat.id}
                    className="flex items-center gap-1 px-3 py-1.5"
                  >
                    <span>{cat.icon}</span>
                    <span className="hidden sm:inline">{cat.name}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
              {emojiCategories.map((cat) => (
                <TabsContent key={cat.id} value={cat.id} className="mt-0">
                  <div className="emoji-grid max-h-[400px] overflow-y-auto p-2">
                    {filteredEmojis.map((emoji) => (
                      <Button
                        key={emoji.emoji}
                        variant="outline"
                        size="icon"
                        className="h-12 w-12 text-2xl hover:bg-primary hover:text-primary-foreground transition-colors"
                        onClick={() => handleEmojiClick(emoji)}
                        title={emoji.name}
                      >
                        {emoji.emoji}
                      </Button>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          ) : (
            <div className="emoji-grid max-h-[400px] overflow-y-auto p-2">
              {filteredEmojis.length > 0 ? (
                filteredEmojis.map((emoji) => (
                  <Button
                    key={emoji.emoji}
                    variant="outline"
                    size="icon"
                    className="h-12 w-12 text-2xl hover:bg-primary hover:text-primary-foreground transition-colors"
                    onClick={() => handleEmojiClick(emoji)}
                    title={emoji.name}
                  >
                    {emoji.emoji}
                  </Button>
                ))
              ) : (
                <div className="col-span-full text-center py-8 text-muted-foreground">
                  No emojis found matching &quot;{searchQuery}&quot;
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
