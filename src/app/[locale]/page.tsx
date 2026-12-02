import { notFound } from "next/navigation";

import { translations } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import Home from "@/components/Home";
import Works from "@/components/Works";
import About from "@/components/About";
import Experience from "@/components/Experience";

type PageProp = {
    params: Promise<{ locale: Locale }>;
}

export default async function Page({ params } : PageProp) {
    const { locale } = await params;
    const currentLocale: Locale = locale;
    const content = translations[currentLocale];

    if (locale !== "ru" && locale !== "en") notFound();

    return(
        <>
            <Home content={ content.home } />
            <Works locale={ currentLocale } title_block={ content.navigation.works } works={ content.works } isHomePage={ true } />
            <About title_block={ content.navigation.about } about={ content.about } />
            <Experience title_block={ content.navigation.experience } experience={ content.experience } />
        </>
    )
}