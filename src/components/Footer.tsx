type FooterProps = {
    name: string;
    copyright: string;
    development: string;
}

const Footer = ({ name, copyright, development }: FooterProps) => {
    return(
        <footer className="custom-footer">
            <div className="logo">
                <a className="logo-link text-(--accent)" href="#home">{ name }</a>
            </div>

            <div className="">
                <p className="text-default text-(--snd-accent) text-(length:--size-decreased)">© {new Date().getFullYear()} { copyright }</p>
                <p className="text-default text-(--snd-accent) text-(length:--size-decreased)">{ development }</p>
            </div> 
        </footer>
    )
}

export default Footer;