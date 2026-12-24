# Solea

Projeto conceitual de e-commerce de calçados de Michaela Galbiati. A modernização preserva os 15 nomes e preços ilustrativos do catálogo original, agora com categorias, filtros, detalhe individual, seleção de tamanho, sacola e finalização simulada. Não é uma loja comercial: não há estoque, venda, cobrança, entrega ou coleta de informações.

## Interface

Identidade visual esportiva editorial em tons naturais, verde e contraste lima. As ilustrações vetoriais originais desta versão são variações de uma silhueta gráfica, não fotos nem representações técnicas de produtos reais. Os materiais históricos permanecem no Git e não são usados na experiência nova.

| Navegação | Rota |
| --- | --- |
| Início | `#/` |
| Catálogo, 15 modelos com busca, cor e ordenação | `#/colecao` |
| Três categorias | `#/colecao/urbano`, `#/colecao/movimento`, `#/colecao/essenciais` |
| Detalhe do produto (15 rotas) | `#/produto/nude-runner` (exemplo) |
| Sacola | `#/sacola` |
| Checkout simulado | `#/finalizar` |
| Guia de tamanhos demonstrativo | `#/guia` |
| Sobre o projeto | `#/sobre` |

O roteamento usa hash; os links diretos funcionam com um servidor estático e não dependem de regras de rewrite. A sacola é armazenada localmente no navegador (IDs de modelo, tamanho e quantidade), com dados validados e quantidade limitada. O checkout precisa de consentimento explícito sobre a natureza fictícia e não solicita nome, contato, endereço ou pagamento. Ao concluir, esvazia a sacola local.

## Rodar e testar

Requer Node e npm; usa as dependências React/CRA já presentes no projeto.

```sh
npm ci
npm start
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

A publicação deve usar o diretório `build/`. O app não faz chamadas externas. A versão anterior permanece no histórico.

### Arquivos

- `src/App.js`: navegação, páginas, controles e ilustração SVG.
- `src/App.css`: identidade visual responsiva e estilos de acessibilidade.
- `src/soleaCatalog.js`: catálogo, filtros, cálculo e validação da sacola.
- `src/App.test.js`: testes de filtragem, sacola e interação React.
- `public/index.html`: metadados em português.
