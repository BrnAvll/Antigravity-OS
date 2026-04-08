-- 1. Fix: Function Search Path Mutable
-- https://supabase.com/docs/guides/database/database-linter?lint=0011_function_search_path_mutable
-- Defining search_path='' prevents malicious use of the search path
ALTER FUNCTION public.prevent_negative_stock() SET search_path = '';
ALTER FUNCTION public.get_my_role() SET search_path = '';
ALTER FUNCTION public.update_updated_at_column() SET search_path = '';
ALTER FUNCTION public.log_wo_status_change() SET search_path = '';
ALTER FUNCTION public.check_concurrent_corrective_wo() SET search_path = '';

-- 2. Fix: RLS Policy Always True
-- https://supabase.com/docs/guides/database/database-linter?lint=0024_permissive_rls_policy
-- Removendo a política aberta e restringindo a atualização de OS
DROP POLICY IF EXISTS "Atualizacao de OS" ON public.work_orders;
CREATE POLICY "Atualizacao de OS" ON public.work_orders 
  FOR UPDATE TO authenticated 
  USING (public.get_my_role() IN ('admin', 'leader', 'technician'));
