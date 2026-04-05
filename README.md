# 🚀 Dashboard Refrigera Brasil - Guia de Migração Local

Este projeto foi desenvolvido com **Next.js 15**, **Tailwind CSS** e **Firebase**. Siga os passos abaixo para transferir o desenvolvimento para o seu computador usando o VS Code.

## 📥 Passo 1: Enviar as alterações para o GitHub
Aqui no terminal do Firebase Studio (abaixo), execute os seguintes comandos:

1. **Adicione o repositório remoto** (se ainda não fez):
   ```bash
   git remote add origin https://github.com/Deivissond894/Dashboard_Separa_Brotas.git
   ```

2. **Envie os arquivos**:
   ```bash
   git add .
   git commit -m "Finalizando preparação para migração local"
   git push -u origin main
   ```
   *Nota: Pode ser que o terminal peça seu usuário e senha/token do GitHub.*

## 💻 Passo 2: No seu computador (VS Code)

1. **Abra o VS Code** e abra o terminal (Ctrl + `).
2. **Clone o Repositório**:
   ```bash
   git clone https://github.com/Deivissond894/Dashboard_Separa_Brotas.git
   ```
3. **Entre na Pasta**:
   ```bash
   cd Dashboard_Separa_Brotas
   ```
4. **Instale as Dependências**:
   Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.
   ```bash
   npm install
   ```
5. **Inicie o Ambiente de Desenvolvimento**:
   ```bash
   npm run dev
   ```
   O projeto estará rodando em `http://localhost:3000`.

## 🛠️ Tecnologias Principais
- **Framework**: Next.js 15 (App Router)
- **Estilização**: Tailwind CSS + ShadCN UI
- **Banco de Dados**: Firebase Firestore (Projeto: relatorio-screen)
- **Autenticação**: Firebase Auth (Anonymous Login)
- **Ícones**: Lucide React

---
Desenvolvido com suporte da IA do Firebase Studio.