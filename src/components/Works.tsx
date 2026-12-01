type Work = {
    name_project: string;
    category: string;
    adress: string;
    img: string;    
}

type WorksProps = {
    title_block: string;
    works: Work[];
}

const Works = ({ title_block, works }: WorksProps) => {
    return(
        <section id="works" className="mt-[2.5rem]">
            <h2 className="title-block text-(--accent)">{ title_block }</h2>
            <div className="works-container">
                {
                    works.map((work, index) => {
                        return(
                            <div className="work-item" key={ `work-item-${index + 1}` }>
                                <div className="work-img-container">
                                    <img src="#" alt="" className="custom-img" />
                                </div>
                                <div className="text-default ml-(--size-standart) min-[641px]:ml-0">
                                    <p className="text-(length:--size-increased) text-(--text)">
                                        { index + 1 < 10 ? `0${index + 1}` : `${index + 1}` } — { work.name_project }</p>
                                    <p className="text-(length:--size-standart) text-(--snd-accent)">{ work.category } · { work.adress }</p>
                                </div>
                            </div>
                        )
                    })
                }    
            </div>
            <button type="button" className="button-more">Еще 5 работ</button>
        </section>
    )
}

export default Works;