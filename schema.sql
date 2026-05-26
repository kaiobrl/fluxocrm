-- ========================================================
-- SCHEMA PARA O FLOWCRM
-- Copie e cole este código no SQL Editor do seu projeto Supabase
-- ========================================================

-- 1. Tabela de Clientes
CREATE TABLE IF NOT EXISTS public.clientes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    project TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'active', -- 'active' ou 'pending'
    avatar TEXT
);

-- 2. Tabela de Projetos
CREATE TABLE IF NOT EXISTS public.projetos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    progress INTEGER DEFAULT 0,
    tag TEXT NOT NULL DEFAULT 'tag-ui' -- 'tag-ui', 'tag-dev', 'tag-front'
);

-- 3. Tabela de Tarefas (Kanban)
CREATE TABLE IF NOT EXISTS public.tarefas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    tag TEXT NOT NULL DEFAULT 'tag-dev',
    status TEXT NOT NULL DEFAULT 'todo' -- 'todo', 'inprogress', 'done'
);

-- 4. Tabela de Finanças (Receitas)
CREATE TABLE IF NOT EXISTS public.financas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    description TEXT NOT NULL,
    value NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    month_index INTEGER NOT NULL -- 0 a 5 (Jan a Jun) conforme nosso gráfico
);

-- 5. Tabela de Eventos (Agenda)
CREATE TABLE IF NOT EXISTS public.eventos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    title TEXT NOT NULL,
    event_time TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'blue', -- 'blue', 'purple', 'green'
    type_text TEXT NOT NULL
);

-- 6. Configurações Globais (Opcional - mas útil para o perfil)
CREATE TABLE IF NOT EXISTS public.perfil (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT DEFAULT 'Seu Nome',
    email TEXT DEFAULT 'seu@email.com',
    photo TEXT DEFAULT 'https://i.pravatar.cc/100'
);

-- ========================================================
-- DICA DO MESTRE: SEGURANÇA (RLS)
-- Por padrão, o Supabase bloqueia o acesso. Para este projeto
-- educacional, vamos habilitar o acesso público inicial.
-- Em produção, você usaria Políticas de Segurança (Policies).
-- ========================================================

ALTER TABLE public.clientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projetos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tarefas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.eventos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.perfil ENABLE ROW LEVEL SECURITY;

-- Criando políticas para permitir tudo (Apenas para teste inicial!)
CREATE POLICY "Permitir tudo para clientes" ON public.clientes FOR ALL USING (true);
CREATE POLICY "Permitir tudo para projetos" ON public.projetos FOR ALL USING (true);
CREATE POLICY "Permitir tudo para tarefas" ON public.tarefas FOR ALL USING (true);
CREATE POLICY "Permitir tudo para financas" ON public.financas FOR ALL USING (true);
CREATE POLICY "Permitir tudo para eventos" ON public.eventos FOR ALL USING (true);
CREATE POLICY "Permitir tudo para perfil" ON public.perfil FOR ALL USING (true);
