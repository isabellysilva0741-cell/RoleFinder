import { useState } from "react"
import { Header } from "../../components/Header"
import { TextField } from "../../components/Text"

export const AboutPage = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("")
    const handleSubmit = event => {
        event.preventDefault()
    }

    return (
        <>
            <Header />


            <main className="w-full flex py-12 justify-start min-h-screen bg-blue-100">
                <div className="space-y-3">
                    <h1 className="font-bold text-xl ">Quem somos nós</h1>
                    <p>Criado em 2025, o Rolêfinder tem como objetivo ajudar e descobrir lugares,evento e rolês perto de você de fomar facil e pratica com suas Recomendação e opiniões diversas</p>
                </div >
                <div>
                    <form onSubmit={handleSubmit}>
                        <TextField
                            id="name"
                            name="fullname"
                            label="nome completo"
                            type="text"
                            placeholder="Nome completo"
                            value={name}
                            onChange={event => setName(event.target.value)}
                        />
                        <TextField
                            id="email"
                            name="e-mail"
                            label="e-mail"
                            type="text"
                            placeholder="email@gmail.com"
                            value={email}
                            onChange={event => setName(event.target.value)}
                        />
                        <TextField
                            id="massage"
                            name="massage"
                            label="massage"
                            type="text"
                            placeholder="message"
                            value={message}
                            onChange={event => setName(event.target.value)}
                        />




                    </form>
                </div>


            </main>
        </>

    )
}