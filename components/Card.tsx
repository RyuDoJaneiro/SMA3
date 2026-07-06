import { Link, type To } from "react-router"

interface CardInfo
{
        title: string,
        subtitle?: string,
        image?: string,
        link: To
}

export default function Card({title, subtitle, image, link}: CardInfo)
{
        return(
                <Link to={link}>
                        <div className="bg-white bg-cover bg-center flex flex-col justify-end rounded-lg text-white
                        size-40
                        sm:size-62
                        md:size-72
                        lg:size-80
                        xl:size-80" 
                        style={{ backgroundImage: `url(${image})` }}>
                                <div className="p-2 w-40 sm:w-62 md:w-72 lg:w-80 xl:w-80 h-1/3 bg-red-500">
                                        <h2>{title}</h2>
                                        <h3 className="text-white/50">{subtitle ? null : "Vuelve pronto..."}</h3>
                                </div>
                        </div>
                </Link>
        )
}      