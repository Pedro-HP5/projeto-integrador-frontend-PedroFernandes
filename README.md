# PaperLog

O **PaperLog** é um espaço pessoal para organizar leituras e registrar opiniões sobre livros e suas adaptações. O projeto apresenta uma biblioteca pessoal, permitindo consultar obras, avaliações e resenhas escritas pelo próprio usuário. A proposta é reunir em um único lugar o histórico de leituras e as reflexões sobre cada obra.

O sistema foi desenvolvido como um projeto acadêmico, com foco na organização de uma biblioteca individual e no registro de experiências de leitura.

## Tecnologias utilizadas

- **HTML5:** estruturação semântica e organização do conteúdo das páginas.
- **CSS3:** estilização, layouts, responsividade e identidade visual.
- **JavaScript:** funcionalidades, manipulação do DOM, filtros, avaliações e processamento dos dados.
- **Git e GitHub:** versionamento e hospedagem do código-fonte.

O projeto utiliza HTML, CSS e JavaScript puro, sem frameworks ou bibliotecas externas de desenvolvimento.

## Capturas de tela

### Desktop

![PaperLog em desktop](assets/images/paperlog-desktop.png)

### Mobile

![PaperLog em dispositivos móveis](assets/images/paperlog-mobile.png)

## Funcionalidades

- Visualização da página inicial e da biblioteca pessoal.
- Consulta às páginas individuais das obras.
- Registro e exibição de avaliações e resenhas.
- Organização das obras por informações e status de leitura.
- Pesquisa e filtragem das obras cadastradas.
- Exibição de resumos e informações da biblioteca.
- Interface adaptável a diferentes tamanhos de tela.

## Estrutura do projeto

```text
PaperLog/
├── assets/
│   ├── audio/
│   │   ├── alex-morgan-coffee-shop-peaceful-afternoon-calm-573880.mp3
│   │   └── alex-morgan-coffee-shop-peaceful-afternoon-calm-573880.wav
│   ├── fonts/
│   │   ├── cinzel/
│   │   │   └── static/
│   │   ├── cinzel_decorative/
│   │   ├── lato/
│   │   ├── nunito_sans/
│   │   └── tangerine/
│   ├── icons/
│   │   ├── favicon.ico
│   │   ├── paperlog_favicon.png
│   │   ├── paperlog_favicon.svg
│   │   └── PaperLog_Home_Logo.png
│   └── images/
│       ├── LOTM_Cover.jpg
│       ├── ORV_Cover.jpg
│       ├── paperlog-desktop.png
│       ├── paperlog-mobile.png
│       ├── Shadow_Slave_Cover.jpg
│       ├── SSSCSH_Cover.jpg
│       └── TBATE_Cover.jpg
├── css/
│   ├── reset.css
│   ├── style.css
│   └── variables.css
├── js/
│   └── script.js
├── pages/
│   ├── biblioteca.html
│   ├── obra.html
│   ├── lord_of_the_mysteries/
│   │   └── lordOfTheMysteries_BookPage.html
│   ├── omniscient_reader_viewpoint/
│   │   └── omniscientReaderViewpoint_BookPage.html
│   ├── shadow_slave/
│   │   └── shadowSlave_BookPage.html
│   ├── sss_class_revival_hunter/
│   │   └── sssClassHunter_BookPage.html
│   └── the_beginning_after_the_end/
│       └── theBeginningAfterTheEnd_BookPage.html
├── .gitignore
├── index.html
└── README.md
```

*Observação: os nomes dos arquivos de áudio foram abreviados nesta representação. As pastas de fontes e páginas individuais também contêm arquivos internos que não foram detalhados para manter a árvore mais legível.*

## Como executar o projeto

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o arquivo `index.html` utilizando a extensão **Live Server**.
4. O projeto será aberto no navegador, permitindo navegar pelas páginas e utilizar suas funcionalidades.

Também é possível abrir o arquivo `index.html` diretamente no navegador, embora o Live Server seja recomendado durante o desenvolvimento.

## Mapeamento dos requisitos

A tabela abaixo relaciona os principais requisitos técnicos da disciplina com os locais em que foram implementados no projeto.

| Requisito | Arquivo | Localização / Implementação |
|---|---|---|
| Estruturação semântica do HTML | Arquivos HTML | `index.html` e páginas da pasta `pages/` |
| Separação e organização dos estilos | Arquivos CSS | `css/reset.css`, `css/variables.css` e `css/style.css` |
| Responsividade | `css/style.css` | Regras de layout adaptáveis a diferentes tamanhos de tela |
| Array de objetos para representar as obras | `js/script.js` | Estrutura de dados utilizada por `carregarObras()` |
| Condicionais `if/else` e `switch` | `js/script.js` | Processamento e classificação em `classificarStatus()` e `resumirObras()` |
| Estruturas de repetição | `js/script.js` | Laços utilizados no processamento dos dados em `resumirObras()` |
| Uso de `const` e `let`, escopo local e retorno de funções | `js/script.js` | Funções de processamento e renderização |
| Conversão explícita com `Number()` | `js/script.js` | Leitura e processamento dos valores dos formulários |
| Métodos `map()`, `filter()` e `reduce()` | `js/script.js` | Função `resumirObras()` |
| Criação e inserção de elementos no DOM | `js/script.js` | Funções `criarCartao()`, `criarCapa()`, `criarPlaceholder()` e funções de renderização |
| Uso de `textContent` | `js/script.js` | Criação e preenchimento dos elementos da interface |
| Pesquisa e filtragem de obras | `js/script.js` | Função `aplicarFiltros()` |
| Resumo dinâmico da biblioteca | `js/script.js` | Função `renderizarResumo()` |
| Eventos e delegação de eventos | `js/script.js` | Função `tratarClique()` e listeners de eventos |
| Atributos de acessibilidade e estados dos controles | Arquivos HTML e `js/script.js` | Atributos ARIA, estados dos botões e elementos interativos |
| Inicialização do JavaScript após o carregamento do DOM | `js/script.js` | Listener do evento `DOMContentLoaded` |
| Carregamento do JavaScript com `defer` | Arquivos HTML | Elementos `<script>` das páginas |

## Autor

- **Nome:** Pedro Henrique Pereira Fernandes
- **RGM:** 47427094
- **Curso:** Engenharia de Software