import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { FileText, Inbox, Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { getEmployerApplications, updateApplicationStatus, getApplicationFileUrl } from "@/lib/employer.functions";
import { APPLICATION_STATUSES } from "@/lib/employer";

export function EmployerApplications() {
  const load = useServerFn(getEmployerApplications);
  const setStatus = useServerFn(updateApplicationStatus);
  const fileUrl = useServerFn(getApplicationFileUrl);
  const qc = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ["employer-applications"], queryFn: () => load() });

  async function changeStatus(id: string, status: (typeof APPLICATION_STATUSES)[number]) {
    try { await setStatus({ data: { id, status } }); await qc.invalidateQueries({ queryKey: ["employer-applications"] }); toast.success("Status updated"); }
    catch { toast.error("Could not update status"); }
  }
  async function open(path: string) {
    const win = window.open("", "_blank");
    try { const { url } = await fileUrl({ data: { path } }); if (win) win.location.href = url; else window.location.href = url; }
    catch { win?.close(); toast.error("Could not open file"); }
  }

  if (isLoading) return <p className="py-8 text-muted-foreground">Loading applications…</p>;
  if (error) return <p className="py-8 text-destructive">Could not load applications.</p>;
  if (!data?.length) return <div className="border-y py-12"><Inbox className="mb-4 h-8 w-8 text-primary" /><h3 className="text-lg font-semibold">No applications yet</h3><p className="mt-1 text-sm text-muted-foreground">Applications sent through the Azmera Jobs form for your vacancies appear here.</p></div>;

  return <div className="divide-y border-y">
    {data.map((a) => <article key={a.id} className="grid gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_auto]">
      <div className="min-w-0">
        <h3 className="break-words text-lg font-semibold">{a.full_name}</h3>
        <p className="text-sm text-muted-foreground">Applied for <span className="font-medium text-foreground">{a.job_title}</span> · {new Date(a.created_at).toLocaleDateString()}</p>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a href={`mailto:${a.email}`} className="inline-flex min-w-0 items-center gap-1 break-all text-primary"><Mail className="h-4 w-4 shrink-0" />{a.email}</a>
          {a.phone && <a href={`tel:${a.phone}`} className="inline-flex items-center gap-1 text-primary"><Phone className="h-4 w-4" />{a.phone}</a>}
        </div>
        {a.cover_letter && <p className="mt-3 whitespace-pre-line break-words text-sm text-muted-foreground">{a.cover_letter}</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => open(a.cv_path)}><FileText className="h-4 w-4" />CV</Button>
          {a.document_paths.map((p, i) => <Button key={p} size="sm" variant="ghost" onClick={() => open(p)}><FileText className="h-4 w-4" />Document {i + 1}</Button>)}
        </div>
      </div>
      <select aria-label={`Status for ${a.full_name}`} value={a.status} onChange={(e) => changeStatus(a.id, e.target.value as (typeof APPLICATION_STATUSES)[number])} className="h-9 w-fit rounded-md border bg-background px-2 text-sm capitalize">
        {APPLICATION_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
    </article>)}
  </div>;
}
