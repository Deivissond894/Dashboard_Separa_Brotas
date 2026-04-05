
# 🚀 Dashboard Refrigera Brasil - Guia de Migração Local

Este projeto foi desenvolvido com **Next.js 15**, **Tailwind CSS** e **Firebase**. Siga os passos abaixo para transferir o desenvolvimento para o seu computador usando o VS Code.

## 📥 Passo 1: Enviar as alterações para o GitHub
Aqui no terminal do Firebase Studio, execute os seguintes comandos:
```bash
git add .
git commit -m "Finalizando preparação para migração local"
git push origin main
```

## 💻 Passo 2: No seu computador (VS Code)

1. **Clone o Repositório**:
   Abra o VS Code, abra o terminal (Ctrl + `) e digite:
   ```bash
   git clone https://github.com/Deivissond894/Dashboard_Separa_Brotas.git
   ```

2. **Entre na Pasta**:
   ```bash
   cd Dashboard_Separa_Brotas
   ```

3. **Instale as Dependências**:
   Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.
   ```bash
   npm install
   ```

4. **Inicie o Ambiente de Desenvolvimento**:
   ```bash
   npm run dev
   ```
   O projeto estará rodando em `http://localhost:3000`.

## 🛠️ Tecnologias Principais
- **Framework**: Next.js 15 (App Router)
- **Estilização**: Tailwind CSS + ShadCN UI
- **Banco de Dados**: Firebase Firestore
- **Autenticação**: Firebase Auth (Anonymous Login)
- **Ícones**: Lucide React

---
Desenvolvido com suporte da IA do Firebase Studio.
