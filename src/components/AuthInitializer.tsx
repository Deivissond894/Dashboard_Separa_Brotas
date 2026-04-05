
'use client';

import { useAuth } from '@/firebase';
import { useEffect } from 'react';
import { signInAnonymously } from 'firebase/auth';

/**
 * Componente cliente responsável por garantir uma sessão anônima 
 * para acesso seguro aos dados do Firestore.
 */
export function AuthInitializer({ children }: { children: React.ReactNode }) {
  const auth = useAuth();

  useEffect(() => {
    if (auth) {
      signInAnonymously(auth).catch((err) => {
        // Erro silencioso em produção, apenas emite se necessário
        console.error("Sessão anônima falhou:", err);
      });
    }
  }, [auth]);

  return <>{children}</>;
}
