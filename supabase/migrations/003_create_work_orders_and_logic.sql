-- 1. Criação de Enums de OS
CREATE TYPE wo_type AS ENUM ('improvement', 'preventive', 'predictive', 'corrective', 'setup');
CREATE TYPE wo_status AS ENUM ('open', 'in_progress', 'paused', 'waiting_approval', 'closed');

-- 2. Tabela Base: Ordens de Serviço
CREATE TABLE public.work_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    requester_id UUID REFERENCES public.profiles(id) ON DELETE RESTRICT,
    machine_id UUID REFERENCES public.machines(id) ON DELETE RESTRICT,
    type wo_type NOT NULL,
    status wo_status NOT NULL DEFAULT 'open',
    title TEXT NOT NULL,
    description TEXT,
    execution_date TIMESTAMPTZ, -- Editável para retroatividade
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.work_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Leitura global de OS" ON public.work_orders FOR SELECT TO authenticated USING (true);
CREATE POLICY "Atualizacao de OS" ON public.work_orders FOR UPDATE TO authenticated USING (true); 

-- 3. Tabela N:N de Técnicos Alocados
CREATE TABLE public.work_order_technicians (
    work_order_id UUID REFERENCES public.work_orders(id) ON DELETE CASCADE,
    technician_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (work_order_id, technician_id)
);

-- 4. Tabela de Logs de Tempo (Event Sourcing) Imutáveis
CREATE TABLE public.work_order_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    work_order_id UUID REFERENCES public.work_orders(id) ON DELETE CASCADE,
    technician_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL, 
    previous_status wo_status,
    new_status wo_status NOT NULL,
    justification TEXT,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger nativo para logar o tempo de forma automática sempre que o status mudar (garantia imutável de Data-First)
CREATE OR REPLACE FUNCTION log_wo_status_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status IS DISTINCT FROM NEW.status THEN
        INSERT INTO public.work_order_events (work_order_id, technician_id, previous_status, new_status, timestamp)
        VALUES (NEW.id, auth.uid(), OLD.status, NEW.status, NOW());
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trigger_log_wo_status_change
AFTER UPDATE ON public.work_orders
FOR EACH ROW EXECUTE PROCEDURE log_wo_status_change();


-- 5. Intertravamento Principal: Bloqueio de Manutenção Corretiva Concorrente
-- Trigger A: Na mudança de status da OS
CREATE OR REPLACE FUNCTION check_concurrent_corrective_wo()
RETURNS TRIGGER AS $$
DECLARE
    active_corrective_count INT;
BEGIN
    -- Se estiver iniciando/retomando uma corretiva
    IF NEW.status = 'in_progress' AND NEW.type = 'corrective' THEN
        SELECT COUNT(*)
        INTO active_corrective_count
        FROM public.work_order_technicians wot
        JOIN public.work_orders wo ON wo.id = wot.work_order_id
        WHERE wot.technician_id IN (
            SELECT technician_id FROM public.work_order_technicians WHERE work_order_id = NEW.id
        )
        AND wo.id != NEW.id
        AND wo.type = 'corrective'
        AND wo.status = 'in_progress';

        IF active_corrective_count > 0 THEN
            RAISE EXCEPTION 'Um ou mais técnicos alocados já possuem uma Manutenção Corretiva em andamento. Pause-as primeiro.';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_check_concurrent_corrective_wo
BEFORE UPDATE ON public.work_orders
FOR EACH ROW EXECUTE PROCEDURE check_concurrent_corrective_wo();
