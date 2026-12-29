import { useEffect, useState, type FormEvent } from 'react';
import type { Task } from './types';

interface TaskFormProps {
  editingTask: Task | null;
  busy: boolean;
  onSubmit: (title: string) => Promise<void>;
  onCancel: () => void;
}

export default function TaskForm({ editingTask, busy, onSubmit, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState('');
  useEffect(() => setTitle(editingTask?.title ?? ''), [editingTask]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = title.trim();
    if (!value) return;
    await onSubmit(value);
    if (!editingTask) setTitle('');
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-[#8c856b] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#716b58]">{editingTask ? 'Perbarui task' : 'Task baru'}</p>
        <h2 className="mt-1 text-xl font-semibold text-[#25220f]">{editingTask ? 'Edit tugas' : 'Apa yang perlu dilakukan?'}</h2>
      </div>
      <label htmlFor="task-title" className="mb-2 block text-sm font-medium text-[#302d20]">Judul task</label>
      <input id="task-title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={180} placeholder="Contoh: Selesaikan latihan Week 14" className="w-full rounded-xl border border-[#8c856b] bg-white px-4 py-3 text-sm text-[#25220f] outline-none transition placeholder:text-stone-400 focus:border-[#3b3305] focus:ring-2 focus:ring-[#3b3305]/15" />
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button disabled={busy || !title.trim()} className="rounded-xl bg-[#3b3305] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#51470b] disabled:cursor-not-allowed disabled:opacity-50">{busy ? 'Menyimpan…' : editingTask ? 'Simpan perubahan' : 'Tambah task'}</button>
        {editingTask && <button type="button" onClick={onCancel} disabled={busy} className="rounded-xl border border-[#8c856b] px-5 py-3 text-sm font-semibold text-[#3b3305] hover:bg-[#f7f6f1] disabled:opacity-50">Batal edit</button>}
      </div>
    </form>
  );
}
