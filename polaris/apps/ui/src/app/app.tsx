// @polaris/generated — edit with caution
import { Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import styles from './app.module.css';

function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Polaris</h1>
      <p className={styles.subtitle}>Production-grade full-stack application template</p>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading…</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
