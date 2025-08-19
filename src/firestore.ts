import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";
import { app } from "./firebase";

const db = getFirestore(app);

export async function saveBattleToFirestore(battle: any) {
  await addDoc(collection(db, "battles"), battle);
}

export async function loadBattlesFromFirestore() {
  const snap = await getDocs(collection(db, "battles"));
  return snap.docs.map((doc) => doc.data());
}
