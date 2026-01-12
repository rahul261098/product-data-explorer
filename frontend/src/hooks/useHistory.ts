import { useEffect } from 'react';
import { useRouter } from 'next/router';

export function useHistory() {
  const router = useRouter();

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('history') || '[]');
    history.push(router.pathname);
    localStorage.setItem('history', JSON.stringify(history));
    fetch('/api/history', { method: 'POST', body: JSON.stringify({ pathJson: history }) });
  }, [router.pathname]);
}