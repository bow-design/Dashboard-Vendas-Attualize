
import { collection, getDocs, query } from "firebase/firestore";
import { db } from "./firebase";
import type { Salesperson } from "./types";

/**
 * Fetches all salespeople from the Firestore database.
 * This function can be used in server-side contexts like `generateStaticParams`.
 * Note: This fetches ALL salespeople across ALL users, which is suitable for a build
 * process but would need to be secured with `where('userId', '==', currentUser.uid)`
 * for client-side fetches if the app were multi-tenant in a different way.
 * For `generateStaticParams`, fetching all is correct as it needs to know all
 * possible dynamic paths at build time.
 */
export async function getSalespeople(): Promise<Pick<Salesperson, 'id' | 'name'>[]> {
  try {
    const salespeopleQuery = query(collection(db, "salespeople"));
    const querySnapshot = await getDocs(salespeopleQuery);
    
    if (querySnapshot.empty) {
      console.log("No salespeople found in the database.");
      return [];
    }

    const salespeople = querySnapshot.docs.map(doc => ({
      id: doc.id,
      name: doc.data().name as string,
    }));
    
    return salespeople;
  } catch (error) {
    console.error("Error fetching salespeople for static generation:", error);
    // In a build process, it's better to fail loudly or return an empty array.
    return [];
  }
}
