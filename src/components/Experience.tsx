import ExperienceControls from "./client/ExperienceControls";

type ExperienceItem = {
    type_experience: string;
    period: string;
    title_institution: string;
    job_title: string;
    responsibilities: string[]
}

type ExperienceProps = {
    title_block: string;
    experience: ExperienceItem[];
}

const Experience = ({ title_block, experience }: ExperienceProps) => {

    return(
        <section id="experience" className="mt-[2.5rem]">
            <h2 className="title-block text-(--accent)">{ title_block }</h2>
            <ExperienceControls experience={ experience } />
        </section>
    )
}

export default Experience;