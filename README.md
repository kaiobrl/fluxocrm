# 🚀 FlowCRM — Freelancer Dashboard (Cloud Ready)

Bem-vindo ao **FlowCRM**, uma solução profissional, robusta e moderna para freelancers gerenciarem seus clientes, projetos, tarefas e finanças. Este projeto evoluiu de um protótipo estático para uma aplicação web completa, segura e pronta para a nuvem.

---

## 🛠️ O que construímos

Transformamos este dashboard em uma ferramenta de gestão real com foco em **arquitetura sênior** e **segurança**:

### 1. **Segurança e Autenticação (Supabase Auth)** 🔐
- **Página de Login/Cadastro**: Interface Premium com login via e-mail e suporte preparado para login social (Google/GitHub).
- **Guarda de Rotas (`guard.js`)**: Sistema de segurança que protege todas as páginas internas, exigindo autenticação ativa para o acesso.
- **Gerenciamento de Sessão**: Lógica para manter o usuário logado e permitir logout seguro.

### 2. **Infraestrutura Cloud (Supabase Ready)** 🌐
- **Conexão com Banco de Dados**: Toda a estrutura para migrar do armazenamento local para o PostgreSQL na nuvem foi preparada.
- **Schema SQL Automatizado**: Arquivo [schema.sql](file:///c:/Users/win11_25h2/Desktop/projetoa1/schema.sql) pronto para criar todas as tabelas e políticas de segurança (RLS) com um clique.
- **Configuração Segura**: Centralização de chaves de API no arquivo [supabase-config.js](file:///c:/Users/win11_25h2/Desktop/projetoa1/supabase-config.js).

### 3. **Funcionalidades Avançadas de UI/UX** 💎
- **Menu Lateral Dinâmico**: Carregamento via JS para evitar repetição de código (Princípio DRY).
- **Sistema de Temas (Dark/Light)**: Alternância inteligente com correção automática de contraste em ícones e tags.
- **Animações Premium**: Efeitos de transição `fade-in` e animações de menu em cascata.
- **Dashboard Reativo**: O painel principal calcula automaticamente estatísticas baseadas nos seus dados reais.

---

## 🚀 Como fazer o Deploy (Hospedagem)

Como o FlowCRM é uma aplicação estática moderna, ele pode ser hospedado gratuitamente:

### **Opção Recomendada: Netlify (Manual)**
1. Crie uma conta em [netlify.com](https://www.netlify.com/).
2. Vá em **"Add new site"** -> **"Deploy manually"**.
3. Arraste toda a pasta do projeto para a área de upload.
4. **Pronto!** Seu site terá um link público e seguro (HTTPS).

### **Opção Profissional: Vercel + GitHub**
1. Suba seu código para um repositório no **GitHub**.
2. Conecte sua conta do GitHub na [Vercel](https://vercel.com/).
3. Selecione o repositório e clique em **Deploy**.
4. O site será atualizado automaticamente toda vez que você fizer um novo commit.

---

## 🏗️ Próximos Passos de Evolução

- **Migração Total para Cloud**: Substituir as chamadas de `localStorage` remanescentes pelas funções `async` do Supabase preparadas nos scripts.
- **Dashboard Customizável**: Implementar a funcionalidade de arrastar e reorganizar os cartões da página inicial.
- **Notificações em Tempo Real**: Usar o Realtime do Supabase para atualizar o dashboard instantaneamente quando houver mudanças.

---

## 👨‍🏫 Notas do Mentor
Este projeto agora reflete o padrão de mercado para aplicações SaaS modernas. A separação entre **Segurança (Auth)**, **Interface (UI)** e **Dados (Database)** permite que este sistema cresça de forma sustentável e profissional.

---
*Projeto desenvolvido sob mentoria técnica de um Especialista em Arquitetura de Software.*
