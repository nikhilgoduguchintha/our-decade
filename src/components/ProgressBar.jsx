import { useEffect, useState } from 'react';

export default function ProgressBar() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const p = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      setWidth(Math.min(p * 100, 100));
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0,
      height: 2, background: 'var(--gold)',
      width: width + '%',
      zIndex: 5000,
      transition: 'width 0.1s',
      pointerEvents: 'none',
    }} />
  );
}
