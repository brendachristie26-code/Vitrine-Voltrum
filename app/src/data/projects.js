// Fonte única dos projetos pra home: tudo (cards, listas e números) sai do mesmo
// projects.json que gera trabalhos.html, então as duas páginas nunca se desencontram.
// O `num` se repete entre categorias: nunca buscar projeto só por ele.
import projects from './projects.json'

export const byCategory = (category) => projects.filter((p) => p.category === category)

// Produtos que aparecem na home antes de "mostrar os outros" (num de "produto"):
// Sniper, PigmaCore, Gestão MEI, Cadê o Dinheiro, Ink Tattoo, Manuscrito Voynich
export const HIGHLIGHTED_PRODUCTS = ['01', '02', '08', '12', '24', '25']

export const countProjects = (category) =>
  category === 'total' ? projects.length : byCategory(category).length
