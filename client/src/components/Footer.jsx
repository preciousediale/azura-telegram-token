import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import coinStar from '../img/coinstar.png'
export default function Footer() {

    const location=useLocation().pathname;
    
    return (
        <div className="footer margin-lg px-3 px-sm-4 d-flex justify-content-center">
        <div className="footer-container d-flex d-flex w-100 justify-content-between align-self-center align-items-center mb-3 rounded-lg">
            <div className="p-1 text-center footer-menu">
                <Link className={`p-1 d-flex flex-column ${location==='/dashboard' ? 'text-main' :'text-white'}`}  to="/dashboard">
                    
                    <i className="fas fa-home text-lg"></i>
                    <span className="text-sm">Azura Home</span>
                </Link>
            </div>
           
            <div className="p-1 text-center footer-menu">
                <Link className={`p-1 d-flex flex-column align-items-center ${location==='/tasks' ? 'text-main' :'text-white'}`} to="/tasks">
                    
                    <img src={coinStar} alt="" style={{width:'20px',height:'20px'}}/>
                    <span className="text-sm">Earn More</span>
                </Link>
            </div>

   {/*          <div className="p-1 text-center footer-menu">
                <Link className={`p-1 d-flex flex-column ${location=='/boost' ? 'text-main' :'text-white'}`} to="/">
                    
                    <i className="fas fa-rocket"></i>
                    <span>Boost</span>
                </Link>
            </div> */}

           
            <div className="p-1 text-center footer-menu">
                <Link className={`p-1 d-flex flex-column ${location==='/invite' ? 'text-main' :'text-white'}`} to="/invite">
                    
                    <i className="fas fa-user text-lg"></i>
                    <span className="text-sm">Invite Friends</span>
                </Link>
            </div>

          {/*   <div className="p-1 text-center footer-menu">
                <Link className={`p-1 d-flex flex-column ${location=='/about' ? 'text-main' :'text-white'}`} to="/about">
                    
                    <i className="fas fa-info-circle"></i>
                    <span>About</span>
                </Link>
            </div> */}
        </div>
        </div>
    )
}
