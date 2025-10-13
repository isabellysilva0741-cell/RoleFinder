import { Link } from "react-router-dom"

export const Header = () => {
    return (
        <header className="w-full flex px-5 lg:px-8 justify-between items-center bg-blue-100">
            <h1 className="text-5xl font-bold text-nowrap">Rolê Finder</h1>

            <div className="w-full">

                <ul className="flex justify-around w-full">
                    <li><Link className="text-lg hover:underline " to='/'>Inicio</Link></li>
                    <li><Link className="text-lg hover:underline " to='/'>Recomendação</Link></li>
                    <li><Link className="text-lg hover:underline " to='/sobre'>Sobre</Link></li>
                </ul>
            </div>
        </header>
    )
}