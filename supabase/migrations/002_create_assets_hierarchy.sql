CREATE TYPE operational_status AS ENUM ('operational', 'maintenance', 'stopped');

-- Nível 1: Divisão (Department)
CREATE TABLE public.departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Departamentos visíveis a todos os logados" ON public.departments FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admin/Líder gerenciam departamentos" ON public.departments FOR ALL TO authenticated USING (public.get_my_role() IN ('admin', 'leader'));

-- Nível 2: Máquina / Equipamento
CREATE TABLE public.machines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    department_id UUID REFERENCES public.departments(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    status operational_status NOT NULL DEFAULT 'operational',
    photo_url TEXT,
    manual_pdf_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.machines ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Solicitante ve apenas máquinas de sua Divisão" 
ON public.machines FOR SELECT TO authenticated 
USING (
  department_id = (SELECT department_id FROM public.profiles WHERE id = auth.uid() LIMIT 1)
  OR public.get_my_role() IN ('admin', 'leader', 'technician')
);
CREATE POLICY "Admin e Lider podem gerenciar máquinas"
ON public.machines FOR ALL TO authenticated USING (public.get_my_role() IN ('admin', 'leader'));

-- Nível 3: Subcomponentes
CREATE TABLE public.subcomponents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    machine_id UUID REFERENCES public.machines(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    photo_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.subcomponents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Subcomponentes seguem a visibilidade das máquinas" 
ON public.subcomponents FOR SELECT TO authenticated 
USING (
  machine_id IN (
    SELECT m.id FROM public.machines m 
    WHERE m.department_id = (SELECT department_id FROM public.profiles WHERE id = auth.uid() LIMIT 1)
  )
  OR public.get_my_role() IN ('admin', 'leader', 'technician')
);
CREATE POLICY "Admin e líder gerenciam subcomponentes"
ON public.subcomponents FOR ALL TO authenticated USING (public.get_my_role() IN ('admin', 'leader'));

-- Atualização da Tabela Profiles (Link Departament/Divisão Pai)
ALTER TABLE public.profiles ADD COLUMN department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL;
