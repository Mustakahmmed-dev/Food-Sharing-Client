import { Link } from 'react-router';
import logo from '../assets/logo.png';
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa6";


const Footer = () => {
    return (
        <footer className="footer sm:footer-horizontal bg-base-300 p-10">
            <nav>
                <h6 className="footer-title">Company</h6>
                <div className="">
                    <Link to="/"><img className="w-20 rounded-full" src={logo} alt="Logo" /></Link>
                </div>
                <address>
                    Address: Maungdaw, MM, 443889, Asia <br />
                    Email: contact@sharemeal.com <br />
                    Phone: +908390000000
                </address>
            </nav>
            <nav>
                <h6 className="footer-title">Resources</h6>
                <Link to="/" className='link link-hover'>Home</Link>
                <Link to="/available-foods" className='link link-hover'>Available Foods</Link>
                <Link to="/add-food" className='link link-hover'>Add Food</Link>
                <Link to="/manage-foods" className='link link-hover'>Manage My Foods</Link>
                <Link to="/my-requests" className='link link-hover'>My Food Requests</Link>
            </nav>
            <nav>
                <h6 className="footer-title">Follow Us</h6>
                <div className='flex gap-2'>
                    <a href="https://www.facebook.com/mustakahmmed793" target='_blank' className="link link-hover"> <FaFacebook size={25} /> </a>
                    <a href='https://www.linkedin.com/in/mustakahmmed' target='_blank' className="link link-hover"> <FaLinkedin size={25} /> </a>
                    <a href='https://www.github.com/mustakahmmed-dev' target='_blank' className="link link-hover"> <FaGithub size={25} /> </a>
                </div>
            </nav>
        </footer>
    )
}

export default Footer;