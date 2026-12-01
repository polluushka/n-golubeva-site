type AboutProps = {
    title_block: string;
    about: {
        description: string;
        tools: string[];
        skills: string[];
        img: string;       
    }
    
}

const About = ({ title_block, about }: AboutProps) => {
    return(
        <section id="about" className="mt-[2.5rem]">
            <h2 className="title-block text-(--accent)">{ title_block }</h2>
            <div className="about-container">
                <div className="about-img-container">
                    <img src="#" alt="" className="custom-img" />
                </div>
                <div className="about-info">
                    <p className="text-default text-(length:--size-standart) text-(--text)">{ about.description }</p>
                    <div className="tags-block">
                        <h3 className="subtitle text-(--accent)">Инструменты</h3>
                        <div className="tags">
                            {
                                about.tools.map((tool, index) => <div className="text-default tag-item" key={ `tool-item-${index + 1}` }>{ tool }</div>)
                            }
                        </div>
                    </div>
                    
                    <div className="tags-block">
                        <h3 className="subtitle text-(--accent)">Навыки</h3>
                        <div className="tags">
                            {
                                about.skills.map((skill, index) => <div className="text-default tag-item" key={ `skill-item-${index + 1}` }>{ skill }</div>)
                            }
                        </div>
                    </div>
                    
                </div>
            </div>
        </section>
    )
}

export default About;