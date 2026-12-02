type Props = {
    params: Promise<{
        locale: string;
        slug: string;
    }>;
};

export default async function WorkPage({ params }: Props) {
    const { locale, slug } = await params;

    return (
        <main>
            <h1>Работа: {slug}</h1>
            <p>Язык: {locale}</p>
        </main>
    );
}