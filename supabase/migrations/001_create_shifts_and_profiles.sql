-- 1. Criação de Enums Customizados
CREATE TYPE user_role AS ENUM ('requester', 'technician', 'leader', 'admin');

-- 2. Tabela de Turnos
CREATE TABLE public.shifts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    -- Variável computada que detecta automaticamente se o turno adentra a madrugada
    crosses_midnight BOOLEAN GENERATED ALWAYS AS (start_time > end_time) STORED,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Habilitar RLS no Turno
ALTER TABLE public.shifts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Turnos são visíveis para todos os usuários autenticados."
ON public.shifts FOR SELECT
TO authenticated
USING (true);

-- 3. Tabela de Perfis (Usuários)
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    registration_number TEXT UNIQUE,
    email TEXT UNIQUE,
    phone TEXT,
    avatar_url TEXT,
    role user_role NOT NULL DEFAULT 'requester',
    
    -- department_id UUID REFERENCES departments(id), -- A ser ativado na próxima migration (Máquinas/Setores)
    
    shift_id UUID REFERENCES public.shifts(id),
    deleted_at TIMESTAMPTZ, -- Soft Delete OBRIGATÓRIO (Gemini.md)
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 4. Função de Helper de Autorização (Bypass Recursion)
-- Essa função retorna o grau de autorização sem rodar as políticas RLS na chamada,
-- eliminando o risco do erro "infinite recursion" clássico do Postgres/Supabase.
CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS user_role AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid() LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER;

-- 5. Políticas RLS dos Perfis
-- Todos veem usuários (desde que não estejam deletados - Soft Delete)
CREATE POLICY "Leitura de usuários ativos"
ON public.profiles FOR SELECT
TO authenticated
USING (deleted_at IS NULL);

-- O usuário edita as próprias informações (Apenas se não deletado)
CREATE POLICY "Atualização do próprio perfil"
ON public.profiles FOR UPDATE
TO authenticated
USING (id = auth.uid() AND deleted_at IS NULL);

-- Administradores e Líderes podem alterar informações de outros perfis e criar turnos
CREATE POLICY "Admins e Lideres podem interagir livremente perfis"
ON public.profiles FOR ALL
TO authenticated
USING (public.get_my_role() IN ('admin', 'leader'));

CREATE POLICY "Admins e Lideres manipulam turnos"
ON public.shifts FOR ALL
TO authenticated
USING (public.get_my_role() IN ('admin', 'leader'));

-- 6. Trigger para atualizar `updated_at` (Profiles)
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
