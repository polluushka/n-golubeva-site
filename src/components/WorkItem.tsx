// import Link from "next/link";

// type WorkItemProps = {
//     locale: string;
//     index: number;
//     work: {
//         id: number;
//         name_project: string;
//         category: string;
//         adress: string;
//         img: string;    
//     }
// }

// const WorkItem = ({ locale, work, index }: WorkItemProps) => {
//     return(
//         <div className="work-item">
//             <div className="work-img-container">
//                 <Link href={`/${locale}/works/${work.id}`}><img src="#" alt="" className="size-full" /></Link>
//             </div>
//             <div className="text-default ml-(--size-standart) min-[641px]:ml-0">
//                 <Link href={`/${locale}/works/${work.id}`} className="text-(length:--size-increased) text-(--text)">
//                     { index + 1 < 10 ? `0${index + 1}` : `${index + 1}` } — { work.name_project }</Link>
//                 <p className="text-(length:--size-standart) text-(--snd-accent)">{ work.category } · { work.adress }</p>
//             </div>
//         </div>
//     )
// }

// export default WorkItem;