import { Link, NavLink } from "react-router";
import logoMedical from '../../assets/logo.png'

const Header = () => {

    const links = <>
        <NavLink to='/' className='mr-10 font-medium text-lg'>Home</NavLink>
        <NavLink to='/myBooking' className='mr-10 font-medium text-lg'>My Booking</NavLink>
        <NavLink to='/blogs' className='mr-10 font-medium text-lg'>Blogs</NavLink>
        <NavLink to='/contact' className='mr-10 font-medium text-lg'>Contact</NavLink>
    </>


    return (
        <div className="md:max-w-screen-xl mx-auto">
            <div className="navbar  ">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <a className=" text-xl flex justify-center items-center gap-4"><img src={logoMedical} alt="" /> <span className="text-3xl font-extrabold">Phudu</span></a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn bg-[#176AE5] px-7 py-7 text-white rounded-2xl font-bold text-xl">Emergency</a>
                </div>
            </div>
        </div>
    );
};

export default Header;