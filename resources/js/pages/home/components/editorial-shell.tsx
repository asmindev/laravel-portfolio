import { ReactNode } from 'react';

interface EditorialShellProps {
    children: ReactNode;
}

export function EditorialShell({ children }: EditorialShellProps) {
    return (
        <div className="min-h-screen w-full bg-background text-foreground">
            <div className="mx-auto w-full max-w-6xl">{children}</div>
        </div>
    );
}
