import { Header } from "../../components/Header"
import { HighlightCard } from "../../components/HighlightCard"

export const HomePage = () => {
    return (
        <>
            <Header />

            <main className="w-full flex py-12 justify-start min-h-screen bg-blue-100">
                <div className="w-full flex gap-10 px-5 lg:px-5">
                    <section className="max-w-3xl">
                        <input type="text" placeholder="O que você procura ?" className="px-6 py-1 border rounded-3xl  max-w-lg bg-slate-300" />

                        <div className="py-12">
                            <ul>
                                <li className="flex items-center gap-2">
                                    <input type="checkbox" /><p className="text-2xl font-normal">passeia ao ar livre</p>
                                </li>
                                <li className="flex items-center gap-1">
                                    <input type="checkbox" /><p className=" text-2xl font-normal">Baladas e festa</p>
                                </li>
                                <li className="flex items-center gap-1">
                                    <input type="checkbox" /><p className=" text-2xl font-normal">Shows e evento</p>
                                </li>
                                <li className="flex items-center gap-1">
                                    <input type="checkbox" /><p className=" text-2xl font-normal">Restautante e Bares</p>
                                </li>
                                <li className="flex items-center gap-1">
                                    <input type="checkbox" /><p className=" text-2xl font-normal"> Cultura e arte</p>
                                </li>
                            </ul>
                        </div>
                    </section>

                    <HighlightCard
                        title="Bar pé na cova"
                        description="De segunda/quinta ate 23:30 e de sexta/Domingo até 00:00"
                        img="./pe-na-cova.png"
                    />
                </div>

            </main>
        </>

    )
}