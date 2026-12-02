"use client";

type ExperienceProps = {
    cardIndex: number;
    experience: {
        type_experience: string;
        period: string;
        title_institution: string;
        job_title: string;
        responsibilities: string[]
    }
}

const ExperienceCard = ({ experience, cardIndex }: ExperienceProps) => {
    const enterExperienceCard = (event: React.MouseEvent<HTMLDivElement>) => {
        const experienceItem = event.currentTarget;
        const experienceСontent = experienceItem.querySelector<HTMLDivElement>('.experience-item-content');
        if(!experienceСontent) return;
        const contentHeight = experienceСontent.scrollHeight;
        const itemHeight = experienceItem.scrollHeight - experienceСontent.clientHeight + contentHeight;
        experienceСontent.style.maxHeight = `${contentHeight}px`; 
        experienceItem.style.maxHeight = `${itemHeight}px`; 
    }

    const leaveExperienceCard = (event: React.MouseEvent<HTMLDivElement>) => {
        const experienceItem = event.currentTarget;
        const experienceСontent = experienceItem.querySelector<HTMLDivElement>('.experience-item-content');
        if(!experienceСontent) return;
        experienceСontent.style.maxHeight = "18rem"; 
        experienceItem.style.maxHeight = "21rem"; 
    }

    return(
        <div className="experience-item"
            onMouseEnter={ (event) => enterExperienceCard(event) }
            onMouseLeave={ (event) => leaveExperienceCard(event) } onClick={ (event) => enterExperienceCard(event) }>
            <div className="experience-item-content">
                <div className="head-experience-item text-(--text)">
                    <p className="text-default text-(length:--size-decreased)">{ experience.type_experience }</p>
                    <p className="text-default text-(length:--size-decreased)">{ experience.period }</p>
                </div>
                <h3 className="title-card text-(--accent)">{ experience.title_institution }</h3>
                <p className="text-default text-(length:--size-standart) text-(--text)">{ experience.job_title }</p>
                {
                    experience.responsibilities.length > 1 ? 
                        <ul className="marker-list text-(--text)">
                            {
                                experience.responsibilities.map((responsibility, index) => 
                                    <li className="text-default text-(length:--size-standart)" 
                                        key={ `experience${ cardIndex + 1 }-responsibility${ index + 1 }` }>{ responsibility }</li>)
                            }
                        </ul> : <p className="text-default text-(length:--size-standart) text-(--text)">{ experience.responsibilities[0] }</p>
                }
            </div>
        </div>
    )
}

export default ExperienceCard;