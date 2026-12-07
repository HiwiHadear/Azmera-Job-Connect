DROP POLICY IF EXISTS "public read companies" ON public.companies;
CREATE POLICY "public read hiring companies" ON public.companies FOR SELECT TO anon, authenticated
USING (EXISTS (SELECT 1 FROM public.jobs j WHERE j.company_id = companies.id AND j.status = 'published'));
CREATE POLICY "owner or admin read companies" ON public.companies FOR SELECT TO authenticated
USING (owner_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "anyone upload resumes" ON storage.objects;
CREATE POLICY "applicants upload resumes to open jobs" ON storage.objects FOR INSERT TO anon, authenticated
WITH CHECK (
  bucket_id = 'resumes'
  AND array_length(storage.foldername(name), 1) = 1
  AND name ~* '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(pdf|doc|docx|png|jpg|jpeg)$'
  AND EXISTS (SELECT 1 FROM public.jobs j WHERE j.id::text = (storage.foldername(name))[1]
              AND j.status = 'published' AND (j.deadline IS NULL OR j.deadline >= CURRENT_DATE))
);