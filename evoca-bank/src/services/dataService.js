
import { db } from "../firebase";
import {
    collection,
    getDocs,
    addDoc,
} from "firebase/firestore";

// Ստանալ տվյալները
export async function getData(name) {
    if (!db) return [];

    const snapshot = await getDocs(collection(db, name));

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));
}

// Ավելացնել տվյալներ
export async function addData(name, data) {
    if (!db) return;

    await addDoc(collection(db, name), data);
}

export const getCards = () => getData("cards");
export const getNews = () => getData("news");
export const getHistory = () => getData("history");
