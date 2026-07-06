import Card from "../components/Card"

export default function Home()
{
        return(
                <>
                        <div className="m-3">
                                <h1 className="flex justify-left text-1xl sm:text-2xl md:text-3xl lg:text-4xl mb-5">
                                        Inicio {">"}
                                        <h2 className="text-gray-500">‎ Blogs</h2>
                                </h1>
                                <div className="flex flex-wrap justify-center gap-10">
                                        <Card title="¡Pikachu en acción!" subtitle="." image="/pika.jpg" link="/1"/>
                                        <Card title="Vacío" link="" image="/grookey.jpg"/>
                                        <Card title="Vacío" link="" image="/grookey.jpg"/>
                                        <Card title="Vacío" link="" image="/grookey.jpg"/>
                                        <Card title="Vacío" link="" image="/grookey.jpg"/>
                                        <Card title="Vacío" link="" image="/grookey.jpg"/>
                                        <Card title="Vacío" link="" image="/grookey.jpg"/>
                                </div>
                        </div>
                </>
        )
}