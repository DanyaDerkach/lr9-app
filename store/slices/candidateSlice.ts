import { createSlice, nanoid, PayloadAction } from "@reduxjs/toolkit";

export interface Candidate {
  id: string;
  fullName: string;
  experience: number;
  skills: string[];
}

interface CandidateState {
  items: Candidate[];
}

const initialState: CandidateState = {
  items: [
    { id: "1", fullName: "Іваненко Іван Іванович", experience: 2, skills: ["HTML", "CSS"] },
    { id: "2", fullName: "Петренко Олена Петрівна", experience: 5, skills: ["React", "TypeScript"] },
  ],
};

const candidateSlice = createSlice({
  name: "candidate",
  initialState,
  reducers: {
    addCandidate: {
      reducer: (state, action: PayloadAction<Candidate>) => {
        state.items.push(action.payload);
      },
      prepare: (data: Omit<Candidate, "id">) => ({
        payload: { id: nanoid(), ...data },
      }),
    },
    updateCandidate: (state, action: PayloadAction<Candidate>) => {
      const index = state.items.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
    deleteCandidate: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((c) => c.id !== action.payload);
    },
    skillAdded: (state, action: PayloadAction<{ id: string; skill: string }>) => {
      const candidate = state.items.find((c) => c.id === action.payload.id);
      if (candidate && !candidate.skills.includes(action.payload.skill)) {
        candidate.skills.push(action.payload.skill);
      }
    },
  },
});

export const { addCandidate, updateCandidate, deleteCandidate, skillAdded } =
  candidateSlice.actions;

export const addSkill = (id: string, skill: string) =>
  skillAdded({ id, skill: skill.trim() });

export default candidateSlice.reducer;
