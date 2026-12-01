import React from 'react';
import { ClerkProvider } from '@clerk/nextjs';
import { dark } from '@clerk/themes';

// Clerk's browser bundle is heavy, so public pages never mount this provider.
// The sign-in, sign-out and admin routes do. Admin needs it because Clerk's
// session token expires after about a minute and only the browser client
// refreshes it; without it, server actions and uploads fail as signed out.
export function StudioAuthProvider({ children }: { children: React.ReactNode }) {
    return (
        <ClerkProvider
            appearance={{
                baseTheme: dark,
                elements: {
                    formButtonPrimary: {
                        backgroundColor: '#c6a466',
                        color: '#17140f',
                    },
                },
            }}
        >
            {children}
        </ClerkProvider>
    );
}
