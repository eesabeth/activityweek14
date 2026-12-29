import { useCallback, useEffect, useState } from 'react';
import { taskApi } from './api';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import type { Task } from './types';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try { setTasks(await taskApi.list()); }
    catch (requestError) { setError(requestError instanceof Error ? requestError.message : 'Gagal memuat task.'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { void loadTasks(); }, [loadTasks]);

  async function saveTask(title: string) {
    setSaving(true); setError(''); setSuccess('');
    try {
      if (editingTask) { await taskApi.update(editingTask.id, { title }); setEditingTask(null); setSuccess('Task berhasil diperbarui.'); }
      else { await taskApi.create({ title }); setSuccess('Task berhasil ditambahkan.'); }
      await loadTasks();
    } catch (requestError) { setError(requestError instanceof Error ? requestError.message : 'Gagal menyimpan task.'); }
    finally { setSaving(false); }
  }

  async function deleteTask(task: Task) {
    if (!window.confirm(`Hapus task “${task.title}”?`)) return;
    setDeletingId(task.id); setError(''); setSuccess('');
    try {
      await taskApi.remove(task.id);
      if (editingTask?.id === task.id) setEditingTask(null);
      setSuccess('Task berhasil dihapus.');
      await loadTasks();
    } catch (requestError) { setError(requestError instanceof Error ? requestError.message : 'Gagal menghapus task.'); }
    finally { setDeletingId(null); }
  }

  return (
    <div className="min-h-screen bg-[#fffefa] text-[#25220f]">
      <header className="border-b border-[#8c856b] bg-white"><div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"><a href="#main" className="text-lg font-bold tracking-tight text-[#3b3305]">Task<span className="font-normal text-stone-500"> / Week 14</span></a><p className="text-sm text-stone-600">Pengelola tugas · React, Express, Prisma</p></div></header>
      <main id="main" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <section className="mb-8 max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#716b58]">Ruang kerja</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-[#25220f] sm:text-4xl">Daftar task Anda</h1><p className="mt-3 text-sm leading-6 text-stone-600 sm:text-base">Tambah dan kelola task. Setiap perubahan disimpan melalui API backend.</p></section>
        <div className="mb-5 space-y-3" aria-live="polite">{error && <div role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900">{error}</div>}{success && <div role="status" className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{success}</div>}</div>
        <div className="grid gap-8 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)] lg:items-start"><TaskForm editingTask={editingTask} busy={saving} onSubmit={saveTask} onCancel={() => setEditingTask(null)} /><TaskList tasks={tasks} loading={loading} deletingId={deletingId} onEdit={(task) => { setEditingTask(task); setSuccess(''); }} onDelete={(task) => void deleteTask(task)} /></div>
        <footer className="mt-12 border-t border-[#dedacc] pt-5 text-xs text-stone-500">Data task dimuat langsung dari layanan backend lokal.</footer>
      </main>
    </div>
  );
}
