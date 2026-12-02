import Works from "@/components/Works";
import { translations } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

type Props = {
    params: Promise<{
        locale: Locale;
        slug: string;
    }>;
};

export default async function WorkPage({ params }: Props) {
    const { locale, slug } = await params;
    const currentLocale: Locale = locale;
    const content = translations[currentLocale];
    
    return (
        <>
            <Works locale={ currentLocale } title_block={ content.navigation.works } works={ content.works } isHomePage={ false } />
        </>
    );
}