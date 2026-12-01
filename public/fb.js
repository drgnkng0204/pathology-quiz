// Firestore 接続。firebase-config.js が未設定なら null を返し、端末内保存で動く。
import { firebaseConfig } from './firebase-config.js';
const V = '10.14.1';
export const db = await (async () => {
  try {
    if (!firebaseConfig || !firebaseConfig.projectId) return null;
    const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    const fs = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
    const a = app.initializeApp(firebaseConfig);
    const f = fs.getFirestore(a);
    return {
      doc(path) {
        const ref = fs.doc(f, path);
        return {
          set: (d) => fs.setDoc(ref, d),
          // {q:{id:rec}} は FieldPath で1問ずつマージ（map全体を置換しない）
          update: (d) => {
            const args = [];
            for (const k in d) {
              if (k === 'q' && d.q && typeof d.q === 'object') {
                for (const id in d.q) args.push(new fs.FieldPath('q', id), d.q[id]);
              } else args.push(k, d[k]);
            }
            return fs.updateDoc(ref, ...args);
          },
        };
      },
      collection(path) {
        const c = fs.collection(f, path);
        return { onSnapshot: (next, err) => fs.onSnapshot(c, next, err) };
      },
    };
  } catch (e) { console.warn('Firebase unavailable', e); return null; }
})();
