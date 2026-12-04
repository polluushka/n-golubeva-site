"use client";
import { ReactNode } from "react";

type ButtonIconProps = {
    icon: ReactNode;
    classname: string;
    type: string;
}

const ButtonIconNav = ({ icon, classname, type }: ButtonIconProps) => {

    function toogleNavOpen() {
        const headerNav = document.querySelector(".header-nav-container");
        const body = document.querySelector("body");
        headerNav?.classList.toggle("header-nav-open");
        headerNav?.classList.contains("header-nav-open") ? body?.classList.add("inactive-bg") : body?.classList.remove("inactive-bg");
    }

    function toogleLangMenu() {
        const langMenu = document.querySelector(".lang-menu");
        langMenu?.classList.toggle('lang-menu-active');
    }

    return (
        <button type="button" className={ `header-icon-button ${classname}` } 
            onClick={ () => { type === "menu" && toogleNavOpen() } }
            onMouseEnter={ () => { type === "lang" && toogleLangMenu() } }
            onMouseLeave={ () => { type === "lang" && toogleLangMenu() } }>{ icon }</button>
    )
}

export default ButtonIconNav;