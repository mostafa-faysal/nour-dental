"use client";
import { useMutation } from "@tanstack/react-query";
import { http } from "@/services/http";
import Button from "./Button";

export default function ApiTester({ method = "GET", path, body }) {
  const run = useMutation({
    mutationFn: () => http.request({ method, url: path.replace(/^\/api/, ""), data: body, validateStatus: () => true }),
  });
  const res = run.data;
  return (
    <div className="card bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <span className="badge badge-primary badge-soft font-bold">{method}</span>
        <code className="flex-1 text-sm">{path}</code>
        <Button variant="outline" className="btn-sm" onClick={() => run.mutate()} disabled={run.isPending}>{run.isPending ? "Running..." : "Try it"}</Button>
      </div>
      {body && <pre className="mockup-code mt-3 overflow-auto rounded-xl bg-neutral p-3 text-xs text-neutral-content">{JSON.stringify(body, null, 2)}</pre>}
      {res && <pre className="mt-3 max-h-64 overflow-auto rounded-xl bg-neutral p-3 text-xs text-neutral-content"><span className="text-accent">HTTP {res.status}</span>{"\n"}{JSON.stringify(res.data, null, 2)}</pre>}
    </div>
  );
}
