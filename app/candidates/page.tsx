"use client";

import { useState } from "react";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addCandidate,
  updateCandidate,
  deleteCandidate,
  addSkill,
  Candidate,
} from "@/store/slices/candidateSlice";

const emptyForm = { fullName: "", experience: 0, skills: "" };

const btn = "rounded-lg bg-sky-500 px-4 py-1.5 text-white hover:bg-sky-600";
const input = "rounded-lg border border-gray-300 px-3 py-1.5";
const card = "rounded-xl border border-gray-200 p-4 shadow-sm";

export default function CandidatesPage() {
  const dispatch = useAppDispatch();
  const candidates = useAppSelector((state) => state.candidate.items);

  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);
  const [newSkills, setNewSkills] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim()) return;

    const data = {
      fullName: form.fullName.trim(),
      experience: Number(form.experience),
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
    };

    if (editId) {
      dispatch(updateCandidate({ id: editId, ...data }));
      setEditId(null);
    } else {
      dispatch(addCandidate(data));
    }
    setForm(emptyForm);
  };

  const startEdit = (c: Candidate) => {
    setEditId(c.id);
    setForm({ fullName: c.fullName, experience: c.experience, skills: c.skills.join(", ") });
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm(emptyForm);
  };

  const handleAddSkill = (id: string) => {
    const skill = newSkills[id]?.trim();
    if (!skill) return;
    dispatch(addSkill(id, skill));
    setNewSkills({ ...newSkills, [id]: "" });
  };

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link href="/" className="text-sky-600 hover:underline">← На головну</Link>

      <section className={`my-6 ${card}`}>
        <h2 className="text-xl font-bold mb-2">
          {editId ? "Редагувати здобувача" : "Додати здобувача"}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            className={input}
            placeholder="ПІБ"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          />
          <label>
            Досвід (років):{" "}
            <input
              className={`${input} w-24`}
              type="number"
              min={0}
              value={form.experience}
              onChange={(e) => setForm({ ...form, experience: Number(e.target.value) })}
            />
          </label>
          <input
            className={input}
            placeholder="Навички через кому"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
          />
          <div className="flex gap-2">
            <button type="submit" className={btn}>
              {editId ? "Зберегти" : "Додати"}
            </button>
            {editId && (
              <button type="button" className={btn} onClick={cancelEdit}>
                Скасувати
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="my-6">
        <h2 className="text-xl font-bold mb-2">Здобувачі</h2>
        {candidates.length === 0 && <p>Список порожній</p>}
        <ul className="flex flex-col gap-3">
          {candidates.map((c) => (
            <li key={c.id} className={card}>
              <p><b>ПІБ:</b> {c.fullName}</p>
              <p><b>Досвід:</b> {c.experience} р.</p>
              <p><b>Навички:</b> {c.skills.join(", ") || "—"}</p>
              <div className="flex gap-2 mt-3">
                <input
                  className={input}
                  placeholder="Нова навичка"
                  value={newSkills[c.id] ?? ""}
                  onChange={(e) => setNewSkills({ ...newSkills, [c.id]: e.target.value })}
                />
                <button className={btn} onClick={() => handleAddSkill(c.id)}>
                  Додати навичку
                </button>
              </div>
              <div className="flex gap-2 mt-3">
                <button className={btn} onClick={() => startEdit(c)}>Редагувати</button>
                <button className={btn} onClick={() => dispatch(deleteCandidate(c.id))}>
                  Видалити
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
