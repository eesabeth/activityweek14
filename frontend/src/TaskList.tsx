import type { Task } from './types';

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  deletingId: number | null;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export default function TaskList({ tasks, loading, deletingId, onEdit, onDelete }: TaskListProps) {
  return (
    <section aria-labelledby="task-list-heading">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#716b58]">Daftar tersimpan</p><h2 id="task-list-heading" className="mt-1 text-xl font-semibold text-[#25220f]">Semua task</h2></div>
        {!loading && <span className="rounded-full border border-[#8c856b] px-3 py-1 text-xs font-semibold text-[#3b3305]">{tasks.length} task</span>}
      </div>
      {loading ? <div role="status" className="rounded-2xl border border-[#8c856b] bg-white p-8 text-center text-sm text-stone-600">Memuat task dari backend…</div> : tasks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#8c856b] bg-white p-8 text-center"><h3 className="font-semibold text-[#25220f]">Belum ada task</h3><p className="mt-1 text-sm text-stone-600">Tambahkan task pertama menggunakan form di samping.</p></div>
      ) : (
        <ul className="space-y-3">{tasks.map((task) => (
          <li key={task.id} className="flex flex-col gap-4 rounded-2xl border border-[#8c856b] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="min-w-0"><span className="inline-flex rounded-full bg-[#f3f1e8] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#51470b]">Task #{task.id}</span><h3 className="mt-2 break-words font-medium text-[#25220f]">{task.title}</h3><p className="mt-1 text-xs text-stone-500">Dibuat {new Date(task.createdAt).toLocaleString('id-ID')}</p></div>
            <div className="flex shrink-0 gap-2"><button type="button" onClick={() => onEdit(task)} className="rounded-lg border border-[#8c856b] px-3 py-2 text-sm font-semibold text-[#3b3305] hover:bg-[#f7f6f1]">Edit</button><button type="button" onClick={() => onDelete(task)} disabled={deletingId === task.id} className="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-800 hover:bg-red-50 disabled:opacity-50">{deletingId === task.id ? 'Menghapus…' : 'Hapus'}</button></div>
          </li>
        ))}</ul>
      )}
    </section>
  );
}
