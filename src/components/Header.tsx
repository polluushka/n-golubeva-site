import type { Locale } from "@/lib/i18n";
import ButtonIconNav from "./client/ButtonIconNav";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark, faGlobe } from '@fortawesome/free-solid-svg-icons';
import Link from "next/link";
import Button from "./Button";
import LanguageSwitcher from "./client/LanguageSwitcher";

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
    return(
        <header className="custom-header">
            <div className="header-content">
                <div className="logo">
                    <a className="logo-link text-(--accent)" href="/">{ name }</a>
                </div>
                <ButtonIconNav type="menu" icon={ <FontAwesomeIcon icon={faBars} /> } classname="burger-menu" />
                <div className="header-nav-container">
                    <ButtonIconNav type="menu" icon={ <FontAwesomeIcon icon={faXmark} /> } classname="cross-nav" />
                    <nav className="header-nav">
                        <Link className="text-default header-link" href={`/${locale}/#home`}>{ navigation.home }</Link>
                        <Link className="text-default header-link" href={`/${locale}/#works`}>{ navigation.works }</Link>
                        <Link className="text-default header-link" href={`/${locale}/#about`}>{ navigation.about }</Link>
                        <Link className="text-default header-link" href={`/${locale}/#experience`}>{ navigation.experience }</Link>
                        <Link href="#contacts"><Button content={ navigation.contacts } /></Link>
                        <div className="lang-settings">
                            <ButtonIconNav type="lang" icon={ <FontAwesomeIcon icon={faGlobe} /> } classname="lang-toogle" />
                            <div className="lang-menu">
                                <LanguageSwitcher content="Русский" locale="ru" />
                                <LanguageSwitcher content="English" locale="en" />
                            </div>
                        </div>
                        
                    </nav>
                </div>
            </div>
        </header>
    )
}

export default Header;