<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Render site branding through the shared BrandLogo component using the logo files in public/brand; they must be real static files because external hosts (Vercel) cannot serve Lovable CDN asset paths. Derive the favicon from the same supplied logo.
- CV matching uses a streaming TanStack server route and server-only AI Gateway helpers; CVs and results are not persisted, and terminal provider access blocks are persisted in a service-only table to prevent automatic replay.
- Employer CRUD uses authenticated server functions and company-owner RLS; contact names stay in private profiles, and employer vacancies reuse jobs/external_url so public search and CV Match share the same listings.
- Employer vacancies choose the in-app application form (external_url null) or their own link; employers read/update applications and resume files only for their company's jobs via RLS, with CVs opened through short-lived signed URLs.
