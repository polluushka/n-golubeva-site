import Button from "./Button";

type HomeProps = {
    content: {
        title_normal: string;
        title_italic: string;
        description: string;
        button: string
    } 
}

const Home = ({ content }: HomeProps) => {
    return(
        <section id="home">
            <div className="home-content-text">
                <h1 className="big-title text-(--accent)">
                    <span className="non-italic">{ content.title_normal }</span><br/>
                    <span className="italic ml-[6.25rem]">{ content.title_italic }</span>
                </h1>
                <p className="text-default text-(length:--size-increased) text-(--text) 
                    w-[90%] min-[421px]:w-[80%] min-[641px]:w-[50%] min-[921px]:w-[35%]">{ content.description }</p>
                <Button content={ content.button }></Button>
            </div>
            <div className="home-banner-container">
                <img src="#" alt="" className="custom-img" />
            </div>
        </section>
    )
}

export default Home;