# 🚀 Dashboard Refrigera Brasil - Guia de Migração para VS Code

Este projeto foi preparado para rodar perfeitamente no seu computador local. Siga os passos abaixo:

## 📤 Passo 1: Enviar para o GitHub (Aqui no Studio)
No terminal abaixo, execute estes comandos para garantir que seu código suba para o repositório:

1. **Adicione seu repositório remoto** (se ainda não fez):
   ```bash
   git remote add origin https://github.com/Deivissond894/Dashboard_Separa_Brotas.git
   ```

2. **Envie os arquivos**:
   ```bash
   git push -u origin main
   ```
   *Se der erro de "remote origin already exists", pule para o passo do push.*

## 💻 Passo 2: No seu Computador (VS Code)

1. **Clone o Projeto**:
   Abra o terminal do seu computador e digite:
   ```bash
   git clone https://github.com/Deivissond894/Dashboard_Separa_Brotas.git
   ```

2. **Abra a pasta no VS Code**:
   ```bash
   cd Dashboard_Separa_Brotas
   code .
   ```

3. **Instale as Dependências**:
   Certifique-se de ter o [Node.js](https://nodejs.org/) instalado (versão 18 ou superior).
   ```bash
   npm install
   ```

4. **Inicie o Sistema**:
   ```bash
   npm run dev
   ```
   O dashboard estará disponível em `http://localhost:3000`.

## 🛠️ Detalhes Técnicos
- **Banco de Dados**: Firebase Firestore (Projeto: `relatorio-screen`)
- **Autenticação**: Sessão Anônima (configurada automaticamente)
- **Estilização**: Tailwind CSS + ShadCN UI
- **Ícones**: Lucide React

---
**Dica:** Se você não quiser usar Git, você pode baixar o projeto como ZIP se a interface do Firebase Studio permitir, mas o Git é a forma recomendada para manter o projeto sincronizado.
# Dashboard_Separa_Brotas
# Dashboard_Separa_Brotas
