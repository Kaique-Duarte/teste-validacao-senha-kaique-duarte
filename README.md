# Validador de Senha

Este projeto implementa um validador de senha seguindo regras de segurança definidas no desafio técnico da PsicoAgenda.

## Regras de Validação

Uma senha é considerada válida quando:

- Possui **9 ou mais caracteres**
- Contém **ao menos 1 número**
- Contém **ao menos 1 letra minúscula**
- Contém **ao menos 1 letra maiúscula**
- Contém **ao menos 1 caractere especial**

Caracteres especiais permitidos:

```
@ # $ % ^ & * ( ) - +
```

- **Não pode haver caracteres repetidos**

---

## Tecnologias utilizadas

- JavaScript
- Node.js
- Jest (testes de unidade)

---
## Ferramentas de apoio

- ChatGPT (auxílio na resolução de dúvidas e organização do código)

---
## Estrutura do projeto

```
src
 ├── Validator.js
 └── rules
     ├── LowerCaseRule.js
     ├── UpperCaseRule.js
     ├── NumberRule.js
     ├── SpecialCharRule.js
     ├── MinCharRule.js
     └── NoRepeatRule.js

tests
 └── Validator.test.js
```

---

## Instalação

Clone o repositório:

```bash
git clone https://github.com/Kaique-Duarte/teste-validacao-senha-kaique-duarte.git
```

Entre na pasta do projeto:

```bash
cd teste-validacao-senha-kaique-duarte
```

Instale as dependências:

```bash
npm install
```

---

## Executar os testes

Para rodar os testes de unidade:

```bash
npm test
```

---

## Objetivo do projeto

O objetivo deste projeto é demonstrar:

- organização de regras de negócio
- aplicação de princípios de design
- baixo acoplamento entre componentes
- facilidade de extensão para novas regras
- testes de unidade claros e legíveis