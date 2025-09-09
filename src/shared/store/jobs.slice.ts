
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Job = { id: string; title: string; company: string; status: 'applied'|'interview'|'offer'|'rejected' };
type State = { items: Job[] };
const initialState: State = { items: [] };

const jobsSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    addJob(state, action: PayloadAction<Job>) { state.items.push(action.payload); },
    removeJob(state, action: PayloadAction<string>) { state.items = state.items.filter(j => j.id !== action.payload); }
  }
});
export const { addJob, removeJob } = jobsSlice.actions;
export default jobsSlice.reducer;
