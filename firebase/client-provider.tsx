// src/firebase/client-provider.tsx
'use client';
import { useEffect, useState } from 'react';
import { initializeFirebase } from './index';
import { FirebaseProvider } from './provider';

// This provider is responsible for initializing Firebase on the client side.
// It ensures that Firebase is initialized only once.
export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [firebase, setFirebase] = useState<any>(null);

  useEffect(() => {
    const app = initializeFirebase();
    setFirebase(app);
  }, []);

  if (!firebase) {
    // You can return a loading state here if needed
    return <div>Initializing Firebase...</div>;
  }

  return <FirebaseProvider {...firebase}>{children}</FirebaseProvider>;
}
