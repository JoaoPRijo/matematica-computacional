# Matemática Computacional: materiais interativos

Site estático para o GitHub Pages (Licenciatura em MATD, Iscte Sintra, 2026/2027). Não há passo de
compilação: basta servir esta pasta.

```
index.html                 página inicial (lista de materiais)
slides/
├── residuos/              singularidades, Laurent, resíduos e integrais impróprios
├── edo/                   equações diferenciais ordinárias
└── fourier/               equação do calor e séries de Fourier
```

Os três conjuntos de slides são gerados a partir de fontes separadas (HTML, CSS e vários ficheiros
JavaScript, com o mesmo motor, o mesmo estilo e a mesma estrutura: capa, plano, um slide de título por
secção, exercícios aleatórios, resumo, exercícios para casa e respostas), que ficam fora deste
repositório; aqui está só o resultado de `python3 build.py slides/<nome>/index.html`.

Cada conjunto de slides é um único ficheiro `index.html`, sem dependências locais. Para juntar outro,
cria-se `slides/<nome>/index.html` e acrescenta-se um cartão em `index.html`.

## Publicar

Settings → Pages → *Deploy from a branch* → `main` / `(root)`. O site fica em
<https://joaoprijo.github.io/matematica-computacional/>.

## Ver localmente

```bash
python3 -m http.server 8000
```

e abrir <http://localhost:8000>. Abrir o ficheiro com duplo clique também funciona.

As fórmulas usam MathJax 3.2.2, carregado do jsDelivr, e os tipos de letra vêm do Google Fonts, por isso é
preciso ligação à internet.

## Atalhos nos slides

`→` / `←` navegar · `I` índice · `E` modo estudo (mostra todos os passos; é o modo por omissão no
telemóvel) · `F` ecrã inteiro. `↓` / `↑` também avançam e recuam (para apontadores que usam essas
teclas) e `B` põe o ecrã preto. Cada slide tem endereço próprio, por exemplo
`slides/residuos/#exemplo1`.
