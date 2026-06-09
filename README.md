# Commit Helper

Uma ferramenta visual para montar mensagens de commit no padrao **Conventional Commits**.

O projeto foi criado para ajudar desenvolvedores a escrever commits mais claros, consistentes e faceis de revisar, com uma interface inspirada no visual do Git e de terminal.

## Preview

Abra o arquivo `index.html` no navegador para usar a ferramenta localmente.

## Funcionalidades

- Selecao de tipo de commit: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore` e `perf`
- Campo opcional de escopo
- Campo para issue ou referencia
- Descricao curta com contador de caracteres
- Corpo do commit opcional
- Opcao de `BREAKING CHANGE`
- Previa da mensagem em tempo real
- Botao para copiar o commit pronto
- Layout responsivo com estilo escuro inspirado em Git/terminal

## Exemplo de commit gerado

```txt
feat(ui): adiciona validacao no formulario

Melhora a experiencia da pessoa usuaria ao avisar quando campos obrigatorios nao foram preenchidos.

Refs: #42
```

## Tecnologias

- HTML5
- CSS3
- JavaScript

## Como usar

1. Clone o repositorio:

```bash
git clone https://github.com/Lucianagomes1/Commit-Helper.git
```

2. Acesse a pasta do projeto:

```bash
cd Commit-Helper
```

3. Abra o arquivo `index.html` no navegador.

## Conventional Commits

A estrutura principal usada pela ferramenta e:

```txt
tipo(escopo opcional): descricao curta
```

Alguns exemplos:

```txt
feat: adiciona pagina de login
fix(api): corrige erro no carregamento dos dados
docs: atualiza instrucoes do projeto
refactor(ui): reorganiza componentes do formulario
```

## Objetivo

Este projeto faz parte do meu portfolio Dev e foi pensado como uma ferramenta simples, pratica e util para o dia a dia de desenvolvimento.

## Autora

Desenvolvido por [Luciana Gomes](https://github.com/Lucianagomes1).
