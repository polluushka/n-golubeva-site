'use client'
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { useEffect, useState } from "react";
import calculateWorksGrid from "@/app/functions/calculateWorksGrid";

type Work = {
    id: number;
    name_project: string;
    category: string;
    adress: string;
    img: string;    
}

type WorksProps = {
    locale: Locale;
    title_block: string;
    works: Work[];
    isHomePage: boolean;
}

const Works = ({ locale, title_block, works, isHomePage }: WorksProps) => {

    const [maxVisible, setMaxVisible] = useState(4);

    useEffect(() => {
        calculateWorksGrid();
    }, [maxVisible]);

    return(
        <section id="works" className="mt-[2.5rem]">
            {
                isHomePage && <h2 className="title-block text-(--accent)">{ title_block }</h2>
            }
            <div className="works-container">
                {
                    works.map((work, index) => {
                        if (index > maxVisible - 1) return null;
                        return(
                            <div className="work-item" key={ `work-item-${index + 1}` }>
                                <div className="work-img-container">
                                    <Link href={`/${locale}/works/${work.id}`}><img src="#" alt="" className="size-full" /></Link>
                                </div>
                                <div className="text-default ml-(--size-standart) min-[641px]:ml-0">
                                    <Link href={`/${locale}/works/${work.id}`} className="text-(length:--size-increased) text-(--text)">
                                        { index + 1 < 10 ? `0${index + 1}` : `${index + 1}` } — { work.name_project }</Link>
                                    <p className="text-(length:--size-standart) text-(--snd-accent)">{ work.category } · { work.adress }</p>
                                </div>
                            </div>
                        )
                    })
                }    
            </div>
            {
                works.length > 4 && (isHomePage ?
                    <Link href={`/${locale}/works`}><button type="button" className="button-more">{ `Еще ${ works.length - 4 } работ` }</button></Link>
                    : <button type="button" className="button-more" onClick={ () => { maxVisible === works.length ? setMaxVisible(4) : setMaxVisible(works.length)} }>
                        { maxVisible === works.length ? "Свернуть" : `Еще ${ works.length - 4 } работ` }</button>)
            }
            
        </section>
    )
}

export default Works;