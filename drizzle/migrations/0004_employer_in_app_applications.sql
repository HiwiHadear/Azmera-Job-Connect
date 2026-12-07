CREATE OR REPLACE FUNCTION public.validate_employer_vacancy() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$ BEGIN
 IF auth.uid() IS NOT NULL AND NOT public.has_role(auth.uid(), 'admin') THEN
 IF NEW.status NOT IN ('draft','published','closed') OR NEW.is_featured OR NEW.is_urgent THEN RAISE EXCEPTION 'Invalid vacancy settings'; END IF;
 IF NEW.external_url IS NOT NULL AND (NEW.external_url !~ '^https?://[^[:space:]]+$' OR char_length(NEW.external_url) > 2048) THEN RAISE EXCEPTION 'Invalid application form link'; END IF;
 IF char_length(trim(NEW.title)) NOT BETWEEN 1 AND 160 OR char_length(trim(NEW.summary)) NOT BETWEEN 1 AND 10000 OR char_length(NEW.location) > 160 OR char_length(NEW.responsibilities) > 10000 OR char_length(NEW.qualifications) > 10000 OR char_length(NEW.experience) > 5000 THEN RAISE EXCEPTION 'Invalid vacancy details'; END IF;
 IF NEW.employment_type NOT IN ('Full-Time','Part-Time','Contractual','Freelance','Internship') OR NEW.work_mode NOT IN ('On-Site','Remote','Hybrid') OR NEW.experience_level NOT IN ('Fresher','Beginner','Intermediate','Expert') THEN RAISE EXCEPTION 'Invalid vacancy classification'; END IF;
 IF NEW.salary_min < 0 OR NEW.salary_max < 0 OR NEW.salary_min > NEW.salary_max THEN RAISE EXCEPTION 'Invalid salary range'; END IF;
 END IF; RETURN NEW; END; $$;

GRANT SELECT, UPDATE ON public.applications TO authenticated;
CREATE POLICY "employer read own applications" ON public.applications FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.jobs j JOIN public.companies c ON c.id = j.company_id WHERE j.id = applications.job_id AND c.owner_id = auth.uid()));
CREATE POLICY "employer update own applications" ON public.applications FOR UPDATE TO authenticated
USING (EXISTS (SELECT 1 FROM public.jobs j JOIN public.companies c ON c.id = j.company_id WHERE j.id = applications.job_id AND c.owner_id = auth.uid()))
WITH CHECK (status IN ('new','reviewing','shortlisted','rejected','hired') AND EXISTS (SELECT 1 FROM public.jobs j JOIN public.companies c ON c.id = j.company_id WHERE j.id = applications.job_id AND c.owner_id = auth.uid()));

CREATE POLICY "employer read own job resumes" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'resumes' AND EXISTS (SELECT 1 FROM public.jobs j JOIN public.companies c ON c.id = j.company_id WHERE j.id::text = (storage.foldername(name))[1] AND c.owner_id = auth.uid()));