import { Header } from "../../components/Header"

export const HomePage = () => {
    return (
        <>
            <Header />


            <main className="w-full flex items-center justify-start min-h-screen bg-blue-100">
                <div className="w-full max-w-3xl px-6 lg:px-5">


                    <input type="text" placeholder="Oque você proucura ?" className="px-5 py-2 border rounded-3xl w-full max-w-lg bg-slate-300" />


                    <div>


                        <ul>
                            <li className="flex items-center gap-1">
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
                </div>

            </main>
        </>

    )
}