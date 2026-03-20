// import { useMemory } from '../context/MemoryContext';
// import styles from './StatsBar.module.css';

// export default function StatsBar() {
//   const { memories } = useMemory();
//   if (memories.length === 0) return null;

//   const photos = memories.filter(m => !m.type === "video").length;
//   const videos = memories.filter(m => m.type === "video").length;
//   const years = new Set(
//     memories.map(m => (m.date || '').match(/\d{4}/)?.[0]).filter(Boolean)
//   ).size;

//   const stats = [
//     { num: memories.length, label: 'Memories' },
//     { num: photos, label: 'Photos' },
//     { num: videos, label: 'Videos' },
//     { num: years || '—', label: 'Years Spanned' },
//   ];

//   return (
//     <div className={styles.bar}>
//       {stats.map(s => (
//         <div key={s.label} className={styles.stat}>
//           <div className={styles.num}>{s.num}</div>
//           <div className={styles.label}>{s.label}</div>
//         </div>
//       ))}
//     </div>
//   );
// }
