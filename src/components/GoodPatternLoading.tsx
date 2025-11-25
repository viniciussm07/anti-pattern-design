import { useState } from 'react';
import { Button } from './ui/button';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Skeleton } from './ui/skeleton';
import { Progress } from './ui/progress';
import { Loader2, AlertCircle, CheckCircle2, RefreshCcw } from 'lucide-react';

export function GoodPatternLoading() {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showError, setShowError] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleLoad = () => {
    setIsLoading(true);
    setShowError(false);
    setShowSuccess(false);
    setProgress(0);

    // Simulate progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 300);

    setTimeout(() => {
      setIsLoading(false);
      setShowSuccess(true);
      clearInterval(interval);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 3000);
  };

  const handleError = () => {
    setShowError(true);
    setShowSuccess(false);
    setTimeout(() => {
      setShowError(false);
    }, 5000);
  };

  const retryAction = () => {
    setShowError(false);
    handleLoad();
  };

  return (
    <div className="bg-white p-6 rounded-lg space-y-4">
      <div className="flex gap-2">
        <Button
          onClick={handleLoad}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin mr-2" />
              Carregando...
            </>
          ) : (
            'Carregar Dados'
          )}
        </Button>
        <Button
          onClick={handleError}
          variant="outline"
        >
          Disparar Erro
        </Button>
      </div>

      {isLoading && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Carregando seu conteúdo...</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      )}

      {showSuccess && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle2 className="size-4 text-green-600" />
          <AlertTitle className="text-green-900">Sucesso!</AlertTitle>
          <AlertDescription className="text-green-800">
            Seus dados foram carregados com sucesso.
          </AlertDescription>
        </Alert>
      )}

      {showError && (
        <Alert variant="destructive">
          <AlertCircle className="size-4" />
          <AlertTitle>Não foi possível carregar os dados</AlertTitle>
          <AlertDescription className="space-y-2">
            <p>Não conseguimos buscar seu conteúdo. Isso pode ser devido a um problema de rede ou erro do servidor.</p>
            <Button
              variant="outline"
              size="sm"
              onClick={retryAction}
              className="mt-2"
            >
              <RefreshCcw className="size-3 mr-1" />
              Tentar Novamente
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {isLoading ? (
        <div className="space-y-3">
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <Skeleton className="h-32 w-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <Skeleton className="h-32 w-full" />
        </div>
      ) : !showError && !showSuccess && (
        <div className="space-y-3">
          <div className="border rounded-lg p-4 hover:border-slate-300 transition-colors">
            <h4 className="mb-2">Item de Conteúdo 1</h4>
            <p className="text-sm text-muted-foreground">
              Este é um item de conteúdo de exemplo que foi carregado com sucesso.
            </p>
          </div>
          <div className="border rounded-lg p-4 hover:border-slate-300 transition-colors">
            <h4 className="mb-2">Item de Conteúdo 2</h4>
            <p className="text-sm text-muted-foreground">
              Outro exemplo de conteúdo carregado com formatação adequada.
            </p>
          </div>
          <div className="border rounded-lg p-4 hover:border-slate-300 transition-colors">
            <h4 className="mb-2">Item de Conteúdo 3</h4>
            <p className="text-sm text-muted-foreground">
              Mais conteúdo para demonstrar o estado carregado.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
