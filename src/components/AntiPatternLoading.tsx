import { useState } from 'react';

export function AntiPatternLoading() {
  const [isLoading, setIsLoading] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleLoad = () => {
    setIsLoading(true);
    setShowError(false);
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  };

  const handleError = () => {
    setShowError(true);
    setTimeout(() => {
      setShowError(false);
    }, 3000);
  };

  return (
    <div className="bg-white p-6 rounded space-y-4">
      <div className="flex gap-2">
        <button
          onClick={handleLoad}
          className="px-4 py-2 bg-gray-400 text-white text-sm cursor-pointer"
          disabled={isLoading}
        >
          Carregar Dados
        </button>
        <button
          onClick={handleError}
          className="px-4 py-2 bg-gray-400 text-white text-sm cursor-pointer"
        >
          Disparar Erro
        </button>
      </div>

      {isLoading && (
        <div className="border p-4">
          <div className="text-center">Carregando...</div>
        </div>
      )}

      {showError && (
        <div className="bg-red-100 p-2 text-xs">
          Erro
        </div>
      )}

      {!isLoading && !showError && (
        <div className="space-y-2">
          <div className="h-20 bg-gray-200"></div>
          <div className="h-20 bg-gray-200"></div>
          <div className="h-20 bg-gray-200"></div>
        </div>
      )}
    </div>
  );
}
