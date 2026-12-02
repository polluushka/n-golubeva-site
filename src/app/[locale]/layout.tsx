import { translations } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";
import ClientFunctions from "@/components/client/ClientFunctions";


type LocaleLayoutProps = {
    children: React.ReactNode;
    params: Promise<{
        locale: Locale;
    }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {

    const { locale } = await params;
    const currentLocale: Locale = locale;
    const content = translations[currentLocale];
    
    if (locale !== "ru" && locale !== "en") notFound();
    return (
        <html lang="ru">
            <body>
                <div className="app">
                    <Header locale={ currentLocale } navigation={ content.navigation } name={ content.name } />
                    <main className="custom-container"> { children } </main>
                    <Contacts title={ content.contacts.title } description={ content.contacts.description } connection={ content.contacts.connection } />
                    <Footer name={ content.name } copyright={ content.copyright } development={ content.development } />
                    <ClientFunctions />
                </div>
            </body>
        </html>
    );
}
