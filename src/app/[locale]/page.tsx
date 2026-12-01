import { notFound } from "next/navigation";

import { translations } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import Home from "@/components/Home";
import Works from "@/components/Works";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";

type PageProp = {
    params: Promise<{ locale: Locale }>;
}

export default async function Page({ params } : PageProp) {
    const { locale } = await params;
    const currentLocale: Locale = locale;
    const content = translations[currentLocale];

    if (locale !== "ru" && locale !== "en") notFound();

    return(
        <div className="app">
            <Header locale={ currentLocale } navigation={ content.navigation } name={ content.name } />
            <main className="custom-container">
                <Home content={ content.home } />
                <Works title_block={ content.navigation.works } works={ content.works } />
                <About title_block={ content.navigation.about } about={ content.about } />
                <Experience title_block={ content.navigation.experience } experience={ content.experience } />
            </main>
            <Contacts title={ content.contacts.title } description={ content.contacts.description } connection={ content.contacts.connection } />
            <Footer name={ content.name } copyright={ content.copyright } development={ content.development } />
        </div>
    )
}