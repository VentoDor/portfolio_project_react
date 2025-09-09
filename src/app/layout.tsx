
import '../shared/styles/globals.scss';
import React from 'react';
import { Providers } from './providers';

export const metadata = { title: 'JobTrackr', description: 'Track your job applications' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="container">
            <h1>JobTrackr</h1>
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
