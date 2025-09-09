
'use client';
import React from 'react';
import { Formik, Form, Field } from 'formik';
import { axios } from '@/shared/lib/axios';
import Button from '@/shared/components/Button/Button';

export default function LoginPage() {
  return (
    <div className="card">
      <h2>Login (fake)</h2>
      <Formik initialValues={{ email: '', password: '' }} onSubmit={async (values) => { await axios.post('/auth/login', values); alert('Logged in (fake)'); }}>
        <Form>
          <div><label>Email</label><br/><Field name="email" type="email" /></div>
          <div style={{ marginTop: 8 }}><label>Password</label><br/><Field name="password" type="password" /></div>
          <div style={{ marginTop: 12 }}><Button type="submit" variant="primary">Login</Button></div>
        </Form>
      </Formik>
    </div>
  );
}
