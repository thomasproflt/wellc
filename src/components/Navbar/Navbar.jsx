import React from 'react';
import { Link } from 'react-router-dom';

export const Navbar = () => {
    return (
        <nav className='fixed flex justify-between items-center w-full max-w-full bg-white text-black px-30 py-4 z-50'>
            <div className="">
                Teste
            </div>
            <div className="flex text-[14px] gap-4">
                <ul>
                    <Link to={'/'}>
                    Produtos
                    </Link>
                </ul>
                <ul>
                    <Link to={'/'}>
                    Soluções
                    </Link>
                </ul>
                <ul>
                    <Link to={'/'}>
                    Recursos
                    </Link>
                </ul>
                <ul>
                    <Link to={'/'}>
                    Preços
                    </Link>
                </ul>
                <ul>
                    <Link to={'/'}>
                    Empresas
                    </Link>
                </ul>
            </div>

            <div className="flex gap-2">
                <button className="bg-zinc-300 shadow-black/30 shadow-2xs rounded-full text-[14px] px-5 py-1.5 border-none">
                    Login
                </button>
                <button className="bg-black text-white shadow-black/30 shadow-2xs rounded-full text-[14px] px-5 py-1.5 border-none">
                    Agende
                </button>
            </div>
        </nav>
    );
};
