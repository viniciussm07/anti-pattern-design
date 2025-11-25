import { useState, useEffect } from 'react';
import { AntiPatternForm } from './components/AntiPatternForm';
import { GoodPatternForm } from './components/GoodPatternForm';
import { AntiPatternNavigation } from './components/AntiPatternNavigation';
import { GoodPatternNavigation } from './components/GoodPatternNavigation';
import { AntiPatternLoading } from './components/AntiPatternLoading';
import { GoodPatternLoading } from './components/GoodPatternLoading';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { ThumbsDown, ThumbsUp, ArrowLeftRight, Eye } from 'lucide-react';
import { Button } from './components/ui/button';

export default function App() {
  const [activeExample, setActiveExample] = useState('forms');
  const [showGoodPattern, setShowGoodPattern] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  const examples = [
    { id: 'forms', label: 'Design de Formulários', description: 'Padrões de formulário de cadastro' },
    { id: 'navigation', label: 'Navegação', description: 'Padrões de menu e navegação' },
    { id: 'loading', label: 'Estados de Carregamento', description: 'Padrões de feedback e carregamento' },
  ];

  // Reset reveal state when changing examples
  useEffect(() => {
    setIsRevealed(false);
  }, [activeExample]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4">Comparação de Padrões de UX</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Compare anti-padrões com boas práticas de design de UX. Veja como pequenas mudanças podem fazer uma grande diferença na experiência do usuário.
          </p>
        </div>

        {/* Example Selector */}
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {examples.map((example) => (
            <button
              key={example.id}
              onClick={() => setActiveExample(example.id)}
              className={`px-6 py-3 rounded-lg transition-all cursor-pointer ${
                activeExample === example.id
                  ? 'bg-slate-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 hover:bg-slate-50 shadow'
              }`}
            >
              <div>{example.label}</div>
              <div className="text-xs opacity-75 mt-1">{example.description}</div>
            </button>
          ))}
        </div>

        {/* Pattern Toggle Button */}
        <div className="flex justify-center gap-3 mb-6">
          <Button
            onClick={() => setShowGoodPattern(!showGoodPattern)}
            variant="outline"
            size="lg"
            className="gap-2"
          >
            <ArrowLeftRight className="size-4" />
            {showGoodPattern ? 'Ver Padrão A' : 'Ver Padrão B'}
          </Button>
          <Button
            onClick={() => setIsRevealed(!isRevealed)}
            variant={isRevealed ? "outline" : "default"}
            size="lg"
            className="gap-2"
          >
            <Eye className="size-4" />
            {isRevealed ? 'Esconder Padrões' : 'Revelar Qual é o Bom Padrão'}
          </Button>
        </div>

        {/* Pattern Display - Only one visible at a time */}
        <div className="max-w-4xl mx-auto">
          {!showGoodPattern ? (
            /* Anti-Pattern Side */
            <Card className={`border-2 transition-colors ${
              isRevealed 
                ? 'border-red-200 bg-red-50/50' 
                : 'border-slate-200 bg-white'
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    {isRevealed && <ThumbsDown className="size-5 text-red-600" />}
                    {isRevealed ? 'Anti-Padrão' : 'Padrão A'}
                  </CardTitle>
                    {isRevealed && <Badge variant="destructive">UX Ruim</Badge>}
                </div>
                {isRevealed && (
                  <CardDescription>
                    Erros comuns que frustram os usuários
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                {activeExample === 'forms' && <AntiPatternForm />}
                {activeExample === 'navigation' && <AntiPatternNavigation />}
                {activeExample === 'loading' && <AntiPatternLoading />}
              </CardContent>
            </Card>
          ) : (
            /* Good Pattern Side */
            <Card className={`border-2 transition-colors ${
              isRevealed 
                ? 'border-green-200 bg-green-50/50' 
                : 'border-slate-200 bg-white'
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    {isRevealed && <ThumbsUp className="size-5 text-green-600" />}
                    {isRevealed ? 'Bom Padrão' : 'Padrão B'}
                  </CardTitle>
                    {isRevealed && <Badge className="bg-green-600">Boa UX</Badge>}
                </div>
                {isRevealed && (
                  <CardDescription>
                    Melhores práticas para experiências agradáveis
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                {activeExample === 'forms' && <GoodPatternForm />}
                {activeExample === 'navigation' && <GoodPatternNavigation />}
                {activeExample === 'loading' && <GoodPatternLoading />}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
