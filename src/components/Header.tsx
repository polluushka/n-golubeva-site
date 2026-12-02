import type { Locale } from "@/lib/i18n";
import ButtonIconNav from "./client/ButtonIconNav";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import Link from "next/link";

type HeaderProps = {
    locale: Locale;
    name: string;
    navigation: {
        home: string,
        works: string,
        about: string,
        experience: string,
        contacts: string
    }
}

const Header = ({ locale, navigation, name } : HeaderProps) => {
    const otherLocale = locale === "ru" ? "en" : "ru";

    return(
        <header className="custom-header">
            <div className="header-content">
                <div className="logo">
                    <a className="logo-link text-(--accent)" href="#home">{ name }</a>
                </div>
                <ButtonIconNav icon={ <FontAwesomeIcon icon={faBars} /> } classname="burger-menu" />
                <div className="header-nav-container">
                    <ButtonIconNav icon={ <FontAwesomeIcon icon={faXmark} /> } classname="cross-nav" />
                    <nav className="header-nav">
                        <Link className="text-default header-link" href={`/${locale}/#home`}>{ navigation.home }</Link>
                        <Link className="text-default header-link" href={`/${locale}/#works`}>{ navigation.works }</Link>
                        <Link className="text-default header-link" href={`/${locale}/#about`}>{ navigation.about }</Link>
                        <Link className="text-default header-link" href={`/${locale}/#experience`}>{ navigation.experience }</Link>
                        <Link className="text-default header-link" href={`/${locale}/#contacts`}>{ navigation.contacts }</Link>
                    </nav>
                </div>
            </div>
        </header>
    )
}

export default Header;