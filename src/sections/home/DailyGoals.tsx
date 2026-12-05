import { useEffect, useState } from 'react';
import { Check, ListTodo, Pencil, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { supabase, type DailyGoal } from '@/lib/supabase';
import { InlineSpinner, ErrorState, EmptyState } from '@/components/States';
import { Toggle } from '@/components/ui';

export function DailyGoals() {
  const [goals, setGoals] = useState<DailyGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState('');

  const load = async () => {
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase.from('daily_goals').select('*').order('created_at');
    if (err) setError('Could not load your goals.');
    else setGoals(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setDraft('');
    const { data, error: err } = await supabase.from('daily_goals').insert({ title }).select().single();
    if (err) {
      setError('Could not add the goal.');
      setDraft(title);
    } else if (data) {
      setGoals((g) => [...g, data]);
    }
  };

  const toggle = async (goal: DailyGoal) => {
    setGoals((g) => g.map((x) => (x.id === goal.id ? { ...x, completed: !x.completed } : x)));
    const { error: err } = await supabase.from('daily_goals').update({ completed: !goal.completed }).eq('id', goal.id);
    if (err) {
      setGoals((g) => g.map((x) => (x.id === goal.id ? { ...x, completed: goal.completed } : x)));
      setError('Could not update the goal.');
    }
  };

  const remove = async (id: string) => {
    const prev = goals;
    setGoals((g) => g.filter((x) => x.id !== id));
    const { error: err } = await supabase.from('daily_goals').delete().eq('id', id);
    if (err) {
      setGoals(prev);
      setError('Could not delete the goal.');
    }
  };

  const saveEdit = async () => {
    const title = editDraft.trim();
    if (!editingId || !title) {
      setEditingId(null);
      return;
    }
    const goal = goals.find((g) => g.id === editingId);
    setEditingId(null);
    if (!goal || goal.title === title) return;
    setGoals((g) => g.map((x) => (x.id === goal.id ? { ...x, title } : x)));
    const { error: err } = await supabase.from('daily_goals').update({ title }).eq('id', goal.id);
    if (err) {
      setGoals((g) => g.map((x) => (x.id === goal.id ? { ...x, title: goal.title } : x)));
      setError('Could not update the goal.');
    }
  };

  const resetCompleted = async () => {
    const done = goals.filter((g) => g.completed);
    if (!done.length) return;
    const ids = done.map((d) => d.id);
    setGoals((g) => g.filter((x) => !ids.includes(x.id)));
    const { error: err } = await supabase.from('daily_goals').delete().in('id', ids);
    if (err) {
      load();
      setError('Could not reset completed goals.');
    }
  };

  const doneCount = goals.filter((g) => g.completed).length;

  return (
    <section className="card p-5 flex flex-col gap-3" aria-label="Daily goals">
      <header className="flex items-center justify-between">
        <h2 className="text-sm font-semibold flex items-center gap-2">
          <ListTodo size={16} className="text-accent-500" /> Daily Goals
        </h2>
        {doneCount > 0 && (
          <button onClick={resetCompleted} className="btn-ghost text-xs gap-1 !px-2 !py-1" aria-label="Clear completed goals">
            <RotateCcw size={13} /> Reset done
          </button>
        )}
      </header>

      {error && <p className="text-xs text-danger-500">{error}</p>}

      {loading ? (
        <InlineSpinner label="Loading goals" />
      ) : goals.length === 0 ? (
        <EmptyState icon={<ListTodo size={22} />} title="No goals yet" body="Add a personal task to focus on today." />
      ) : (
        <ul className="space-y-1.5">
          {goals.map((goal) => (
            <li key={goal.id} className="flex items-center gap-2 rounded-lg border divider px-3 py-2">
              <Toggle checked={goal.completed} onChange={() => toggle(goal)} label={`Mark "${goal.title}" ${goal.completed ? 'incomplete' : 'complete'}`} />
              {editingId === goal.id ? (
                <>
                  <input
                    className="input !py-1 flex-1"
                    value={editDraft}
                    autoFocus
                    onChange={(e) => setEditDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit();
                      if (e.key === 'Escape') setEditingId(null);
                    }}
                    aria-label="Edit goal title"
                  />
                  <button onClick={saveEdit} className="btn-ghost !p-1.5 text-success-500" aria-label="Save goal title">
                    <Check size={15} />
                  </button>
                  <button onClick={() => setEditingId(null)} className="btn-ghost !p-1.5" aria-label="Cancel editing">
                    <X size={15} />
                  </button>
                </>
              ) : (
                <>
                  <span className={`flex-1 text-sm ${goal.completed ? 'line-through text-ink-400' : ''}`}>{goal.title}</span>
                  <button
                    onClick={() => { setEditingId(goal.id); setEditDraft(goal.title); }}
                    className="btn-ghost !p-1.5"
                    aria-label={`Edit "${goal.title}"`}
                  >
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => remove(goal.id)} className="btn-ghost !p-1.5 text-danger-500" aria-label={`Delete "${goal.title}"`}>
                    <Trash2 size={14} />
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={add} className="flex gap-2">
        <input
          className="input"
          placeholder="Add a goal for today…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="New goal title"
        />
        <button type="submit" className="btn-primary shrink-0 !px-3" disabled={!draft.trim()} aria-label="Add goal">
          <Plus size={16} />
        </button>
      </form>
    </section>
  );
}
