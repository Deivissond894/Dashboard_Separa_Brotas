'use client';

import type {Metadata} from 'next';
import './globals.css';
import { FirebaseClientProvider, useAuth } from '@/firebase';
import { useEffect } from 'react';
import { signInAnonymously } from 'firebase/auth';

function AuthInitializer({ children }: { children: React.ReactNode }) {
  const auth = useAuth();

  useEffect(() => {
    // Garante que o usuário esteja pelo menos logado anonimamente para ler os dados
    if (auth) {
      signInAnonymously(auth).catch((err) => {
        console.error("Erro ao iniciar sessão anônima:", err);
      });
    }
  }, [auth]);

  return <>{children}</>;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <AuthInitializer>
            {children}
          </AuthInitializer>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
