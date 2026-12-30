# TrapRex — Estudos de caso técnicos

Guia interativo em PT-BR para as sete demonstrações educacionais do portfólio.

## O que contém

- Navegação entre sete projetos: HelpDesk RPG, NetPulse, FinTrack, SprintBoard, TrapRex Drive, API Studio e AlgoLab.
- Diagramas selecionáveis com responsabilidades de cada componente.
- Dois cenários guiados por projeto (14 no total), com entradas, saídas, regras e navegação passo a passo.
- Decisões arquiteturais, trade-offs, testes documentados e limitações explícitas.
- Perguntas de entrevista que revelam pontos técnicos, links para as implementações e demonstrações.
- Links internos por fragmento, por exemplo `#netpulse/flow` ou `#algolab/interview`.

Os cenários são explicações demonstrativas baseadas nas fontes dos projetos; não fazem chamadas às APIs nem alteram os dados das aplicações. As implementações e o escopo estão documentados pelos links de código em cada estudo. O texto diferencia demonstrações públicas, API local e funcionalidades previstas ou ainda não validadas. Não há alegação de implantação em produção ou autoria independente.

## Executar

Sem dependências externas, servidor estático:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Acesse `http://127.0.0.1:8000`. Para testar o modelo de conteúdo com Node 20+:

```bash
npm test
```

## Arquivos

- `index.html` e `style.css`: estrutura acessível, responsiva e apresentação.
- `cases.js`: registros e conteúdos técnicos, separados da interface.
- `app.js`: seleção de projeto, abas, arquitetura, fluxos, perguntas, referências.
- `cases.test.js`: valida estrutura, links, quantidade de estudos e cenários, limites e fallback de rota.
- `package.json`: comandos de teste e servidor.

## Origem do conteúdo

READMEs e arquivos principais dos sete repositórios do portfólio TrapRex. Os links para fontes específicas acompanham os estudos. O caso HelpDesk RPG foi documentado com base no motor público de incidentes e README do portfólio. Os cenários foram escritos para facilitar a revisão e discussão do código.
