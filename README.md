# Matemática Computacional: slides interativos

Site estático para o GitHub Pages (Licenciatura em MATD, Iscte Sintra, 2026/2027). Não há passo de
compilação: basta servir esta pasta.

```
index.html                página inicial: os temas numerados, pela ordem da matéria
assets/
├── css/slides.css        aspeto comum a todos os slides
└── js/slides.js          motor comum: navegação, passos, índice, fórmulas, gráficos,
                          perguntas rápidas, flashcards e exercícios aleatórios
slides/
├── numeros-complexos/    1. Números complexos
├── funcoes-complexas/    2. Funções complexas
├── diferenciabilidade/   3. Diferenciabilidade
├── integracao/           4. Integração complexa
├── series-potencias/     5. Séries de potências
├── residuos/             6. Séries de Laurent e resíduos
├── edo/                  7. Equações diferenciais ordinárias
└── fourier/              8. Equação do calor e séries de Fourier
```

## Formato dos slides

Cada tema é um `slides/<nome>/index.html` com o conteúdo e, no fim, os elementos interativos que só ele usa.
Uma alteração em `assets/` aplica-se a todos os temas.

- **Numeração.** O número do tema está em `<body data-tema="6">`. As secções (6.1, 6.2, …) são numeradas
  automaticamente, tal como a lista de diapositivos na abertura de cada secção.
- **Ordem.** Capa, Plano (com «Antes de começar», que liga aos temas necessários), secções da matéria,
  «Resumo e treino» (`#flashcards`, `#resumo`, `#para-casa`, `#mais-exercicios`, `#mais-solucoes`) e «Explorar em
  casa» (`#explorar`).
- **Progressão.** Os slides servem para dar aulas e para estudar. Um conceito só aparece depois de definido (ou logo
  antes, para o motivar) e há um exemplo de cada vez. Para praticar, há os exercícios aleatórios. Demonstrações
  longas e aplicações ficam em «Explorar em casa».
- **Exercícios.** Todos os exercícios estão escritos nos slides, com solução. Não há referências a livros.
- **Títulos.** O título diz qual é o tópico: «Exemplo: …», «Exercício aleatório: …», «Interpretação geométrica: …»,
  «Quadro-resumo: …», «Perguntas rápidas: …», «Demonstração: …» ou «Aplicação: …».
- **Enunciado primeiro.** Antes de qualquer resolução aparece o que se pretende: caixa `erro` com o rótulo
  «Enunciado» (ou «Objetivo») e, a seguir, caixa `ex` com «Resolução» ou «Passo 1», «Passo 2», …
- **Notação.** `\sen`, `\tgi`, `\Arg z` em $]-\pi,\pi]$, `\Log z = \ln|z| + i\Arg z`, com $\ln$ só para números reais
  positivos, e intervalos na forma $]a,b]$. Na equação do calor, a constante é $\alpha$ e a barra tem comprimento $1$.
- **Cores.** Azul para a parte real, $u$ e os coeficientes; roxo para a parte imaginária e $v$; verde-azulado para o
  módulo, os caminhos e as soluções; laranja para o argumento, os pontos especiais e as raízes.
- **Diapositivo.** `<section class="slide" data-id="…" data-title="…" data-sec="…">`. O que tem a classe `step`
  aparece passo a passo.
- **Ligações.** Dentro do tema, `<a href="#id">`. Para outro tema, `../residuos/index.html#teorema-residuos`.

Para juntar um tema, cria-se `slides/<nome>/index.html` a partir de um dos existentes, acrescenta-se o tema à
lista `TEMAS` em `assets/js/slides.js` (é ela que liga cada tema ao seguinte) e um cartão em `index.html`.

## Publicar

Settings → Pages → *Deploy from a branch* → `main` / `(root)`. O site fica em
<https://joaoprijo.github.io/matematica-computacional/>.

## Ver localmente

```bash
python3 -m http.server 8000
```

e abrir <http://localhost:8000>. Abrir o ficheiro com duplo clique também funciona, desde que a pasta esteja
completa.

As fórmulas usam MathJax 3.2.2, carregado do jsDelivr, e os tipos de letra vêm do Google Fonts, por isso é
preciso ligação à internet.

## Atalhos nos slides

`→` / `↓` / `PageDown` avançar · `←` / `↑` / `PageUp` recuar (funciona com o apontador) · `I` índice ·
`E` modo estudo (mostra todos os passos; é o modo por omissão no telemóvel) · `F` ecrã inteiro.
O botão «Página inicial», na barra de baixo e no índice, volta à lista dos temas.
Cada slide tem endereço próprio, por exemplo `slides/residuos/#flashcards`.
