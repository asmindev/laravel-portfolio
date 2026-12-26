import { useTranslation } from '@/hooks/use-translation';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Profile, SocialLink } from '../types';

interface ContactProps {
    profile: Profile | null;
    socialLinks: SocialLink[];
}

export function Contact({ profile, socialLinks = [] }: ContactProps) {
    const { t } = useTranslation();
    const email = profile?.email || 'asminmin477@gmail.com';

    return (
        <section id="contact" className="scroll-mt-16 border-t border-border/80 py-14 md:py-20">
            <div className="rounded-2xl border border-border/70 bg-muted/20 p-6 sm:p-8">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {t('contact.heading', 'Mari Berkolaborasi')}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {t(
                        'contact.subtitle',
                        'Terbuka untuk diskusi proyek ERP Odoo, pengembangan aplikasi web, atau peluang kerja penuh waktu.',
                    )}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                    >
                        <Mail className="h-4 w-4" />
                        <span>{t('contact.email_cta', 'Kirim Email')}</span>
                    </a>

                    {socialLinks.map((link) => (
                        <a
                            key={link.id}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted/50"
                        >
                            <span>{link.platform}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
