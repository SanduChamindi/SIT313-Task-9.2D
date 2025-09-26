import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { auth, db } from "./firebase-config";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = doc(db, "users", firebaseUser.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          const userData = { uid: firebaseUser.uid, email: firebaseUser.email, ...userSnap.data() };
          console.log("User data loaded:", userData);
          setUser(userData);
        } else {
          await setDoc(userRef, { subscription: "free", subscriptionStart: null, subscriptionEnd: null });
          const newUserData = { uid: firebaseUser.uid, email: firebaseUser.email, subscription: "free", subscriptionStart: null, subscriptionEnd: null };
          console.log("User data loaded (new user):", newUserData);
          setUser(newUserData);
        }
      } else {
        setUser(null);
        console.log("User signed out");
      }
    });
    return () => unsubscribe();
  }, []);

  const logout = () => auth.signOut();

  const upgradeToPremium = useCallback(async () => {
    if (!user) {
      console.warn("No user to upgrade");
      return;
    }
    const userRef = doc(db, "users", user.uid);
    const now = new Date().toISOString();

    try {
      await setDoc(
        userRef,
        {
          subscription: "premium",
          subscriptionStart: now,
          subscriptionEnd: null,
        },
        { merge: true }
      );
      const updatedSnap = await getDoc(userRef);
      if (updatedSnap.exists()) {
        const updatedUser = { uid: user.uid, email: user.email, ...updatedSnap.data() };
        console.log("User data loaded after upgrade:", updatedUser);
        setUser(updatedUser);
      }
    } catch (error) {
      console.error("Upgrade failed:", error);
      throw error;
    }
  }, [user]);

  return (
    <UserContext.Provider value={{ user, logout, upgradeToPremium }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
  // 👈 add export here
