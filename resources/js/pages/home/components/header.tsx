import { ModeToggle } from '@/components/mode-toggle';
import { SupportedLocale, useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';
import { Link, router } from '@inertiajs/react';

export function Header() {
    const { t, locale } = useTranslation();

    const switchLocale = (nextLocale: SupportedLocale) => {
        if (nextLocale === locale) return;
        router.post(
            '/locale',
            { locale: nextLocale },
            {
                preserveScroll: true,
                preserveState: true,
            },
        );
    };

    return (
        <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/85 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
                <div className="flex items-center gap-10">
                    <Link
                        href="/"
                        className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground sm:text-base"
                    >
                        <span
                            aria-hidden="true"
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-sm font-semibold text-background transition-transform duration-200 group-hover:scale-105"
                        >
                            A
                        </span>
                        <span>Asmin</span>
                    </Link>

                    <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
                        <a
                            href="/#about"
                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {t('nav.about', 'Tentang')}
                        </a>
                        <a
                            href="/#projects"
                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {t('nav.projects', 'Proyek')}
                        </a>
                        <a
                            href="/#experience"
                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {t('nav.experience', 'Pengalaman')}
                        </a>
                        <a
                            href="/#skills"
                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {t('nav.skills', 'Keahlian')}
                        </a>
                        <a
                            href="/#contact"
                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {t('nav.contact', 'Kontak')}
                        </a>
                    </nav>
                </div>

                <div className="flex items-center gap-2.5">
                    <div
                        role="group"
                        aria-label="Language switcher"
                        className="inline-flex items-center rounded-full border border-border bg-muted/50 p-0.5 text-[11px] font-medium"
                    >
                        {(['id', 'en'] as SupportedLocale[]).map((code) => (
                            <button
                                key={code}
                                type="button"
                                onClick={() => switchLocale(code)}
                                className={cn(
                                    'rounded-full px-2.5 py-1 uppercase transition-colors',
                                    locale === code
                                        ? 'bg-background text-foreground shadow-2xs'
                                        : 'text-muted-foreground hover:text-foreground',
                                )}
                            >
                                {code}
                            </button>
                        ))}
                    </div>

                    <ModeToggle />
                </div>
            </div>
        </header>
    );
}
