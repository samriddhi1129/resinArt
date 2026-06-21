import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { db } from "@/lib/firebase";
import { doc, setDoc, getDoc, increment } from "firebase/firestore";

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const run = async () => {
      try {
        // Sirf ek baar count karo per session
        if (sessionStorage.getItem("counted")) {
          const snap = await getDoc(doc(db, "siteStats", "visitors"));
          setCount(snap.data()?.visitorCount ?? 0);
          return;
        }

        const ref = doc(db, "siteStats", "visitors");
        await setDoc(ref, { visitorCount: increment(1) }, { merge: true });
        const snap = await getDoc(ref);
        setCount(snap.data()?.visitorCount ?? 0);
        sessionStorage.setItem("counted", "true");
      } catch (e) {
        console.error(e);
      }
    };
    run();
  }, []);

  if (count === null) return null;

  return (
    <div className="inline-flex items-center gap-2 rounded-full glass-dark border border-honey/30 px-4 py-2 text-sm text-muted-foreground">
      <Users size={14} className="text-primary" />
      <span>
        <strong className="text-foreground">{count.toLocaleString("en-IN")}</strong> visitors
      </span>
    </div>
  );
}