export function AntiPatternNavigation() {
  return (
    <div className="bg-white p-4 rounded">
      <div className="flex gap-2 mb-4 text-sm">
        <a href="#" className="text-blue-500">Início</a>
        <span>|</span>
        <a href="#" className="text-blue-500">Produtos</a>
        <span>|</span>
        <a href="#" className="text-blue-500">Serviços</a>
        <span>|</span>
        <a href="#" className="text-blue-500">Sobre</a>
        <span>|</span>
        <a href="#" className="text-blue-500">Contato</a>
        <span>|</span>
        <a href="#" className="text-blue-500">Mais</a>
      </div>
      
      <div className="border-t pt-4">
        <h3 className="mb-2">Produtos</h3>
        <div className="text-xs space-y-1">
          <div>Produto A</div>
          <div>Produto B</div>
          <div>Produto C</div>
          <div>Produto D</div>
          <div>Produto E</div>
          <div className="text-blue-500 cursor-pointer">Mais Produtos...</div>
        </div>
      </div>

      <div className="mt-4 p-3 bg-gray-100 rounded">
        <p className="text-xs">
          Página atual: Produtos {'>'} Categoria {'>'} Subcategoria {'>'} Item
        </p>
      </div>

      <div className="mt-4 flex justify-center gap-1">
        <button className="w-8 h-8 bg-gray-300 text-xs cursor-pointer">{"<"}</button>
        <button className="w-8 h-8 bg-gray-300 text-xs cursor-pointer">1</button>
        <button className="w-8 h-8 bg-gray-300 text-xs cursor-pointer">2</button>
        <button className="w-8 h-8 bg-gray-300 text-xs cursor-pointer">3</button>
        <button className="w-8 h-8 bg-gray-300 text-xs cursor-pointer">...</button>
        <button className="w-8 h-8 bg-gray-300 text-xs cursor-pointer">99</button>
        <button className="w-8 h-8 bg-gray-300 text-xs cursor-pointer">{">"}</button>
      </div>
    </div>
  );
}