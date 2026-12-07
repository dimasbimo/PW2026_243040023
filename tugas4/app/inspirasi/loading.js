export default function LoadingInspirasi() {
  return (
    <div className="space-y-4" role="status">
      <p className="animate-pulse text-sm font-semibold text-slate-700">
        Sedang mengambil referensi peralatan dari API publik...
      </p>
      <div className="grid gap-4 md:grid-cols-2" aria-hidden="true">
        {[1, 2, 3, 4].map((nomor) => (
          <div key={nomor} className="h-28 animate-pulse rounded-xl bg-slate-200" />
        ))}
      </div>
    </div>
  );
}
