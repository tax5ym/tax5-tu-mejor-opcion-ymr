// src/firebase/firestore/use-collection.tsx
'use client';
import {
  onSnapshot,
  query,
  collection,
  where,
  type CollectionReference,
  type Query,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { useFirestore } from '../provider';

type Options = {
  where?: [string, '==', any];
};

export const useCollection = <T>(
  ref: CollectionReference | Query | null,
  options?: Options
) => {
  const [data, setData] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!ref) {
      setIsLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(ref, (snapshot) => {
      const docs = snapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() } as T)
      );
      setData(docs);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [ref]);

  return { data, isLoading };
};
