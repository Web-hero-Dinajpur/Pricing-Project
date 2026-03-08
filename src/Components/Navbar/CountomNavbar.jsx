import React, { useState } from 'react';
import { FaBars } from 'react-icons/fa';
import { GrClose } from 'react-icons/gr';

const navbarData = [
    {
        id: 1,
        name: "Home",
        path: "/"
    },
    {
        id: 2,
        name: "About",
        path: "/about"
    },
    {
        id: 3,
        name: "Services",
        path: "/services"
    },
    {
        id: 4,
        name: "Portfolio",
        path: "/portfolio"
    },
    {
        id: 5,
        name: "Contact",
        path: "/contact"
    }
];
const links = navbarData.map(link => <li key={link.id} className='mr-10 '>{link.name}</li>)

const CountomNavbar = () => {
    const [open, setOpen] = useState(false)
    return (
        <div className='px-10 flex justify-between items-center py-6 bg-gray-500 text-white text-xl'>
            <span className='flex items-center gap-4' onClick={() => { setOpen(!open) }}>
                {
                    open ? <GrClose className='md:hidden' /> : <FaBars className='md:hidden' />
                }
                <ul className={`md:hidden absolute duration-1000 ${
                    open?"top-10":"-top-40"
                }`}>
                    {
                        links
                    }
                </ul>
                <h2>Logo</h2>
            </span>
            <ul className='md:flex hidden'>
                {
                    links
                }
            </ul>
            <button className='btn'>Sign In</button>
        </div>
    );
};

export default CountomNavbar;