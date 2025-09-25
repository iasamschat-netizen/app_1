'use client';

import { PrimeReactProvider } from 'primereact/api';

const primeConfig = {
    ripple: true,
};

export default function PrimeProvider({ children }: { children: React.ReactNode }) {
    return (
        <PrimeReactProvider value={primeConfig}>
            {children}
        </PrimeReactProvider>
    );
}
