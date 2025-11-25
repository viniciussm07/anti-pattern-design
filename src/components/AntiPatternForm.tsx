import { useState } from 'react';

export function AntiPatternForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('Erro');
    setTimeout(() => {
      setError('');
    }, 2000);
  };

  return (
    <div className="bg-white p-6 rounded">
      <h2 className="mb-4">Cadastro</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="text"
            placeholder="Nome"
            className="w-full border border-gray-300 p-2"
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            placeholder="Email"
            className="w-full border border-gray-300 p-2"
          />
        </div>
        <div className="mb-3">
          <input
            type="password"
            placeholder="Senha"
            className="w-full border border-gray-300 p-2"
          />
        </div>
        <div className="mb-3">
          <input
            type="password"
            placeholder="Confirmar Senha"
            className="w-full border border-gray-300 p-2"
          />
        </div>
        <div className="mb-3">
          <input type="checkbox" id="anti-terms" />
          <label htmlFor="anti-terms" className="text-xs ml-1">
            Concordo com os termos e condições
          </label>
        </div>
        {error && (
          <div className="text-red-600 text-xs mb-2">{error}</div>
        )}
        <button
          type="submit"
          className="w-full bg-gray-400 text-white py-2 px-4 cursor-pointer"
        >
          Enviar
        </button>
      </form>
      <div className="mt-4 text-xs text-center text-gray-500">
        Já tem uma conta? <a href="#" className="text-blue-500">Clique aqui</a>
      </div>
    </div>
  );
}
