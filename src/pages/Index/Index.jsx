import React from 'react';
import { Navbar } from '../../components/Navbar/Navbar';

const Index = () => {

    const itemsHero = [
        {
            id: 1,
            tag: "Ativo",
            title: "Conversões",
            number: "127",
            results: "12%",
            img: "/scale.png",
        },
        {
            id: 2,
            tag: "Avg",
            title: "Tempo de Resposta",
            number: "4.2m",
            results: "45% mais rápido",
            img: "/response-time.png",
        },
        {
            id: 3,
            tag: "Resolvido",
            title: "Hoje",
            number: "98",
            results: "Aumento em 18%",
            img: "/resolved.png",
        },
        {
            id: 4,
            tag: "IA",
            title: "Auto-Resolvido",
            number: "54%",
            results: "of all inquiries",
            img: "/auto-resolved.png",
        },
    ];

    return (
        <>
            <Navbar />

            <div className="min-h-screen text-black overflow-hidden">
                <section className="relative min-h-screen flex flex-col items-center justify-center mt-20 bg-gradient-to-t from-[#FBA283] via-[#FBA283]/30 to-[#FBA283]/0">

                    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">

                        <div
                            className="absolute inset-0 text-gray-400 text-sm leading-5 font-mono break-words select-none"
                            style={{
                                fontFamily: "'Share Tech Mono', monospace",
                            }}
                        >
                            {Array(120).fill(
                                '0101010011010101010010101010100101010101010101010010101010101010101010101010010101010101010010101010101010101010101010101010101010'
                            ).join('')}
                        </div>

                    </div>

                    {/* Conteúdo */}
                    <h1 className="title text-center text-4xl md:text-6xl max-w-2xl font-extrabold text-black mb-5">
                        Desenvolvemos Sites Completos
                    </h1>

                    <p className="text-center text-zinc-600 text-[16px] max-w-2xl text-lg mb-5">
                        Um lugar para gerenciar conversas, automatizar processos, e dar a clientes rapidez e uma grande experiência.
                    </p>
                    <div className="relative z-10 px-8 md:px-30">

                        <div className="relative bg-white/20 w-full max-w-full rounded-2xl overflow-hidden">

                            {/* BACKGROUND */}
                            <div className="absolute inset-0 select-none pointer-events-none p-5 bg-white/10">
                                <img
                                    src="/hero-bg.png"
                                    alt="background"
                                    loading="lazy"
                                    decoding="async"
                                    className="
                                        w-full
                                        h-full
                                        object-cover
                                        rounded-xl
                                    "
                                />
                            </div>

                            {/* CONTEÚDO */}
                            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 p-5 md:p-8">

                                {itemsHero.map((item) => (
                                    <div
                                        key={item.id}
                                        className="
                                            bg-white
                                            rounded-2xl
                                            flex
                                            flex-col
                                            p-3
                                            shadow-lg
                                        "
                                    >
                                        <span className="text-zinc-600">
                                            {item.tag}
                                        </span>

                                        <h2 className="mb-5">
                                            {item.title}
                                        </h2>

                                        <div className="flex flex-1 gap-2 items-end mb-10">
                                            <h1 className="text-2xl font-semibold">
                                                {item.number}
                                            </h1>

                                            <span className="text-[14px] text-green-600">
                                                {item.results}
                                            </span>
                                        </div>

                                        <div className="overflow-hidden select-none pointer-events-none">
                                            <img
                                                src={item.img}
                                                alt="items"
                                                className="
                                                w-full
                                                h-full
                                                object-cover
                                            "
                                            />
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </div>
                    </div>

                </section>

                <section className="relative min-h-screen bg-[#FBA283] flex rounded-bl-4xl rounded-br-4xl pt-20 md:pt-0 py-10">

                    {/* Conteúdo */}
                    <div className="relative flex flex-col md:flex-none z-10 px-8 md:px-30 md:mt-20">
                        <div className="flex flex-col">
                            <h1 className="title text-4xl md:text-3xl font-bold text-black">
                                Agents that build for you
                            </h1>

                            <p className="mt-5 text-[16px] text-zinc-800 font-semibold max-w-90 text-lg mb-5">
                                Hand off tasks to AI agents that autonomously plan, make code changes, run commands, and iterate until the job is done.
                                <br />
                                <br />
                                For example, assign a CLI-based agent to triage and fix bugs in the background, interact with another agent to implement a feature using live validation in the integrated browser, and delegate a homepage redesign to a cloud agent that opens a pull request for your team to review.
                            </p>

                            <a
                                href="#"
                                className='underline font-bold'
                            >
                                Get started with agents
                            </a>
                        </div>

                        <div className="relative flex flex-1 items-end justify-end right-0 w-full overflow-hidden rounded-xl pointer-events-none">
                            <img
                                src="/swimlane-anywhere.png"
                                alt="image"
                                className='w-full h-full object-cover'
                            />
                        </div>
                    </div>

                </section>

                <section className="relative min-h-screen flex">

                    {/* Conteúdo */}
                    <div className="relative z-10 px-8 md:px-30 md:mt-20">
                        <h1
                            className="title text-4xl md:text-4xl font-bold text-black"
                        >
                            Desenvolvemos Sites Completos
                        </h1>

                        <p className="mt-5 text-zinc-600 max-w-2xl text-lg">
                            Sistemas modernos, performance extrema e design profissional
                            para empresas que querem crescer no digital.
                        </p>
                    </div>

                </section>
            </div>
        </>
    );
};

export default Index;