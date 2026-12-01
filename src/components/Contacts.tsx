import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTelegram, faViber, faVk } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faPhone, faCopy } from '@fortawesome/free-solid-svg-icons';
import Button from './Button';
import { height, width } from '@fortawesome/free-brands-svg-icons/fa11ty';

type ContactsProps = {
    title: string;
    description: string;
    connection: {
        telegram: string;
        viber: string;
        vk: string;
        tel: string;
        email: string;
    }  
}

const Contacts = ({ title, description, connection  }: ContactsProps) => {
    return(
        <section id="contacts" className="mt-[2.5rem] pt-[2.5rem] pb-[2.5rem]">
            <div className="w-[90%] m-auto text-center grid gap-(--size-standart) place-items-center">
                <h2 className="big-title italic text-(--bg)">{ title }</h2>
                <p className="text-default text-(length:--size-increased) text-(--bg)">{ description }</p>

                <div className="flex gap-(--size-standart)">
                    <a href={ `mailto:${connection.email}` } className="icon-link text-default text-(length:--size-standart) text-(--bg)">
                        <span><FontAwesomeIcon icon={faEnvelope} /></span> { connection.email }</a>
                    <a href={ `tel:+${connection.tel.replace(/\D/g, '')}` } className="icon-link text-default text-(length:--size-standart) text-(--bg)">
                        <span><FontAwesomeIcon icon={faPhone} /></span> { connection.tel }</a>
                </div>
                <div className="flex gap-(--size-standart)">
                    <a href={ connection.telegram } className="network-link text-(--bg)"><FontAwesomeIcon icon={faTelegram} className="!size-full" /></a>
                    <a href={ connection.viber } className="network-link text-(--bg)"><FontAwesomeIcon icon={faViber} className="!size-full" /></a>
                    <a href={ connection.vk } className="network-link text-(--bg)"><FontAwesomeIcon icon={faVk} className="!size-full" /></a>
                </div>
            </div>
        </section>
    )
}

export default Contacts;