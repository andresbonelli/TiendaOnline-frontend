'use client';

import { useEffect, useState } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          window.location.reload(); // hard reload forces server re-render
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 text-center px-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900" />
      <h2 className="text-xl font-semibold font-Montserrat">
        Servidor dormido despertando, espere unos segundos por favor...
      </h2>
      <p className="text-gray-500 text-sm">
        Recargando en <span className="font-bold text-gray-800">{countdown}</span>s
      </p>
    </div>
  );
}