'use client';
import ExperienceCard from "./ExperienceCard";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from "react";
import calculateHeightHeader from "@/app/functions/calculateHeightHeader";


type ExperienceItem = {
    type_experience: string;
    period: string;
    title_institution: string;
    job_title: string;
    responsibilities: string[]
}

type ExperienceProps = {
    experience: ExperienceItem[];
}

const ExperienceControls = ({ experience }: ExperienceProps) => {
    const [countSlider, setCountSlider] = useState(0);
    const [maxScroll, setMaxScroll] = useState(0);
    const [stepScroll, setStepScroll] = useState(0);
    const [translateXScroll, setTranslateXScroll] = useState(0);
    const [isButtons, setUsButtons] = useState(false);
    
    useEffect(() => {
        const clientWidth = document.documentElement.clientWidth;

        if (clientWidth <= 420) {
            setMaxScroll(experience.length - 1);
            if (experience.length > 1) setUsButtons(true);
        }
        if (clientWidth > 420) {
            setMaxScroll(experience.length / 2 - 1);
            if ((clientWidth <= 920 && experience.length > 2) 
                || (clientWidth > 920 && experience.length > 4)) setUsButtons(true);
        }

        calculateHeightHeader();
    }, []);

    useEffect(() => {
        const experienceScrollWidth = document.querySelector<HTMLDivElement>(".experience-scroll")?.scrollWidth;
        const experienceContainerWidth = document.querySelector<HTMLDivElement>(".experience-container")?.offsetWidth;
        if (experienceScrollWidth && experienceContainerWidth) setStepScroll((experienceScrollWidth - experienceContainerWidth) / maxScroll);
    }, [maxScroll]);


    const rightScroll = () => {
        setCountSlider(prev => prev + 1);
        setTranslateXScroll(prev => prev + -stepScroll);
    }

    const leftScroll = () => {
        setCountSlider(prev => prev - 1);
        setTranslateXScroll(prev => prev - -stepScroll);
    }

    return(
        <>
            {
                isButtons &&
                <div className="scroll-buttons-container">
                    {
                        countSlider !== 0 && isButtons &&
                        <button className="scroll-button" id="scroll-left" onClick={() => leftScroll()}>
                            <FontAwesomeIcon icon={faAngleLeft} className="!w-(--size-standart) !h-auto" />
                        </button>
                    }
                    {
                        countSlider !== maxScroll && isButtons &&
                        <button className="scroll-button" id="scroll-right" onClick={() => rightScroll()}>
                            <FontAwesomeIcon icon={faAngleRight} className="!w-(--size-standart) !h-auto" />
                        </button>
                    }
                </div> 
            }
            <div className="experience-container">
                <div className="experience-scroll" style={{ transform: `translateX(${translateXScroll}px)` }}>
                    {
                        experience.map((item, index) => {
                            return(<ExperienceCard experience={ item } key={ `experience-item-${index + 1}` } cardIndex={ index } />)
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default ExperienceControls;