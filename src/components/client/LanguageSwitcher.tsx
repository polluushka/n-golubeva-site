'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type LangProps = {
    locale: "ru" | "en";
    content: string;
}

const LanguageSwitcher = ({ locale, content }: LangProps) => {

    const currentPathname = usePathname();
    const currentLang = currentPathname.split('/')[1];
    const toogleLang = currentLang === 'ru' ? 'en' : 'ru';
    const [pathname, setPathname] = useState("");

    useEffect(() => {
        localStorage.setItem('lang', currentLang);
        setPathname(currentPathname.replace(`/${currentLang}`, `/${locale}`))
        console.log(currentPathname)
    }, [currentPathname, currentLang]);

    function editLang() {
        document.documentElement.lang = toogleLang;
        localStorage.setItem('lang', toogleLang);
    }

    return(
        <Link className={ `text-default header-link ${ currentLang === locale && "!text-(--text) !font-bold"}` } 
            href={ pathname } onClick={ () => editLang() }>{ content }</Link>
    )
}

export default LanguageSwitcher;