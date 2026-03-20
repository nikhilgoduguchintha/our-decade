import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    let ringX = 0, ringY = 0;
    let animId;

    const move = (e) => {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
    };

    const animate = () => {
      animId = requestAnimationFrame(animate);
    };

    let tx = 0, ty = 0;
    const track = (e) => {
      tx = e.clientX; ty = e.clientY;
    };

    const lerp = () => {
      ringX += (tx - ringX) * 0.12;
      ringY += (ty - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      animId = requestAnimationFrame(lerp);
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mousemove', track);
    animId = requestAnimationFrame(lerp);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousemove', track);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} style={{
        width: 10, height: 10,
        background: 'var(--gold)',
        borderRadius: '50%',
        position: 'fixed',
        pointerEvents: 'none',
        zIndex: 9999,
        transform: 'translate(-50%, -50%)',
        mixBlendMode: 'multiply',
        transition: 'width 0.3s, height 0.3s',
      }} />
      <div ref={ringRef} style={{
        width: 36, height: 36,
        border: '1px solid var(--gold)',
        borderRadius: '50%',
        position: 'fixed',
        pointerEvents: 'none',
        zIndex: 9998,
        transform: 'translate(-50%, -50%)',
        opacity: 0.5,
      }} />
    </>
  );
}
