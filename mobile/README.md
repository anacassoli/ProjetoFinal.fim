# BioVest Mobile – Sistema de Questões de Biologia

## Sobre o projeto

O **BioVest Mobile** é a versão mobile do sistema BioVest, desenvolvido para auxiliar estudantes na preparação para vestibulares por meio de questões de Biologia.

O aplicativo permite consultar questões, visualizar enunciados, respostas e comentários, facilitando o acesso aos conteúdos pelo celular.

O projeto foi desenvolvido como parte do curso Técnico em Desenvolvimento de Sistemas do SENAI.

## Tecnologias utilizadas

- React Native
- Expo
- TypeScript
- Expo Router
- Supabase
- AsyncStorage

## Funcionalidades

- Tela de login.
- Autenticação de usuários.
- Consulta de questões de Biologia.
- Visualização dos temas.
- Exibição de enunciados e respostas.
- Navegação entre as telas do aplicativo.

## Estrutura do projeto

```text
BioVest-Mobile/
├── src/
│   ├── app/
│   ├── components/
│   ├── services/
│   └── ...
├── assets/
├── app.json
├── package.json
└── README.md
```

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/anacassoli/BioVest-Mobile.git
```

### 2. Entrar na pasta

```bash
cd BioVest-Mobile
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar o aplicativo

```bash
npx expo start
```

Após iniciar, utilize o Expo Go ou um emulador Android para abrir o aplicativo.

## Banco de dados

O aplicativo utiliza o Supabase para acessar os dados armazenados no banco de dados PostgreSQL.

## Versão Web

O projeto também possui uma versão Web com backend próprio.

Repositório: https://github.com/anacassoli/BioVest-Web-API

## Autoria

Projeto acadêmico desenvolvido por estudantes do curso Técnico em Desenvolvimento de Sistemas – SENAI.