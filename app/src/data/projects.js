// Fonte única dos projetos pra home: tudo (cards, listas e números) sai do mesmo
// projects.json que gera trabalhos.html, então as duas páginas nunca se desencontram.
// O `num` se repete entre categorias: nunca buscar projeto só por ele.
import projects from './projects.json'

export const byCategory = (category) => projects.filter((p) => p.category === category)

export const countProjects = (category) =>
  category === 'total' ? projects.length : byCategory(category).length
