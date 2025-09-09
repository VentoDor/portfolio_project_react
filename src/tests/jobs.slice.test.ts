
import reducer, { addJob, removeJob } from '@/shared/store/jobs.slice';

test('add and remove job', () => {
  const job = { id: '1', title: 'Frontend Dev', company: 'Acme', status: 'applied' as const };
  let state = reducer(undefined, { type: '@@INIT' });
  state = reducer(state, addJob(job));
  expect(state.items).toHaveLength(1);
  state = reducer(state, removeJob('1'));
  expect(state.items).toHaveLength(0);
});
