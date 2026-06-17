# Trabalho Final - Pipeline CI/CD

## Descrição

Este trabalho tem como objetivo implementar uma pipeline de Integração Contínua utilizando GitHub Actions para um projeto Node.js com testes automatizados.

O projeto utilizado foi o TrabalhoPagamento, desenvolvido em outra matéria da pós.

## Tecnologias Utilizadas

* Node.js
* Mocha
* Mochawesome
* GitHub Actions

## O que a pipeline faz

A pipeline foi configurada para:

* Executar automaticamente a cada push no repositório.
* Permitir execução manual através do GitHub Actions.
* Possuir execução agendada (schedule).
* Executar os testes automatizados do projeto.
* Gerar relatório de testes utilizando Mochawesome.
* Armazenar o relatório como artefato da execução.

## Como executar localmente

Instalar dependências:

```bash
npm install
```

Executar os testes:

```bash
npm test
```

Gerar relatório dos testes:

```bash
npm run test:report
```

## Estrutura da Pipeline

Arquivo da pipeline:

```text
.github/workflows/pipeline.yml
```

## Evidências

As evidências da execução da pipeline e do relatório gerado podem ser visualizadas na aba Actions do GitHub.
