
'use client';
import React, { useMemo, useState } from 'react';
import styles from './page.module.scss';
import { useAppDispatch, useAppSelector } from '@/shared/store';
import { addJob } from '@/shared/store/jobs.slice';
import Button from '@/shared/components/Button/Button';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { axios } from '@/shared/lib/axios';

const schema = Yup.object({ title: Yup.string().required('Title is required'), company: Yup.string().required('Company is required') });

export default function Home() {
  const jobs = useAppSelector((s) => s.jobs.items);
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (values: any, { resetForm }: any) => {
    setLoading(true);
    try {
      const res = await axios.post('/jobs', { ...values, status: 'applied' });
      dispatch(addJob({ id: res.data.id, ...values, status: 'applied' }));
      resetForm();
    } finally { setLoading(false); }
  };

  const memoizedJobs = useMemo(() => jobs, [jobs]);

  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <h2>Add Application</h2>
        <Formik initialValues={{ title: '', company: '' }} validationSchema={schema} onSubmit={onSubmit}>
          {({ errors, touched }) => (
            <Form>
              <div>
                <label>Title</label><br/>
                <Field name="title" placeholder="Frontend Developer" />
                {touched.title && errors.title && <div>{errors.title}</div>}
              </div>
              <div style={{ marginTop: 8 }}>
                <label>Company</label><br/>
                <Field name="company" placeholder="Acme Inc." />
                {touched.company && errors.company && <div>{errors.company}</div>}
              </div>
              <div style={{ marginTop: 12 }}>
                <Button type="submit" disabled={loading} variant="primary">{loading ? 'Saving...' : 'Save'}</Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
      <div className={styles.card}>
        <h2>My Applications</h2>
        <ul>
          {memoizedJobs.map((j) => (
            <li key={j.id}><strong>{j.title}</strong> — {j.company} <em>({j.status})</em></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
