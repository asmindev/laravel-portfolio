import { useTranslation } from '@/hooks/use-translation';
import { Profile } from '../types';

interface AboutProps {
    profile: Profile | null;
}

export function About({ profile }: AboutProps) {
    const { t } = useTranslation();

    const details = [
        {
            label: t('about.role_label', 'Peran Saat Ini'),
            value: t('about.role_value', 'Odoo Developer di Technoindo'),
        },
        {
            label: t('about.location_label', 'Lokasi'),
            value: t('about.location_value', profile?.location || 'Kendari, Indonesia'),
        },
        {
            label: t('about.education_label', 'Pendidikan'),
            value: t('about.education_value', 'S.T Teknik Informatika, Univ. Halu Oleo'),
        },
        {
            label: t('about.availability_label', 'Ketersediaan'),
            value: t('about.availability_value', 'Terbuka untuk kolaborasi & proyek'),
        },
    ];

    return (
        <section id="about" className="scroll-mt-16 border-t border-border/80 py-14 md:border-t-0 md:pt-10 md:pb-20">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t('about.heading', 'Tentang Saya')}
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.8] text-muted-foreground sm:text-base">
                <p>{t('about.p1')}</p>
                <p>{t('about.p2')}</p>
            </div>

            <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-border/60 pt-7 text-sm sm:grid-cols-2">
                {details.map((item) => (
                    <div key={item.label} className="border-l-2 border-border pl-3.5">
                        <dt className="text-xs text-muted-foreground">{item.label}</dt>
                        <dd className="mt-0.5 font-medium text-foreground">{item.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
