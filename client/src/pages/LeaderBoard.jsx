
import React, { useEffect, useState, useContext } from 'react'
import goldStar from '../img/goldstar.png'
import { AuthContext } from "../context/authContext";


export default function LeaderBoard() {


    const { currentUser, leaders } = useContext(AuthContext);
    function formatNumber(number) {
        if (number >= 1e9) {
            return (number / 1e9).toFixed(1) + 'B'; // Billion
        } else if (number >= 1e6) {
            return (number / 1e6).toFixed(1) + 'M'; // Million
        } else if (number >= 1e3) {
            return (number / 1e3).toFixed(1) + 'K'; // Thousand
        } else {
            return number.toString(); // If it's less than 1000
        }
    }

    return (


        <div className="container pt-5" >

            <h1 className="display-5 text-white fw-400 mb-3">
                Top Ranking Users <br/>on Azura
            </h1>


                    {
                        Object.keys(leaders).map((key) => (
                                 <div key={key} className={`${leaders[key].tgID===currentUser.tgID ? 'specials':'trp'} rounded p-3 py-1 text-white mb-2 d-flex align-items-center justify-content-between`}>
                                 <img  src={leaders[key].photo} className="rounded-circle" style={{width:'40px'}}/>
                                 <div className=" ms-2 flex-fill">
                                        <p className="mb-1"><i className="fa fa-angle-up text-main"></i> {leaders[key].tgusername}</p>
                                        <div className="d-flex align-items-center text-sm w-75">
                                            <span className="fw-500 text-gold"><img src={goldStar} className="me-1" style={{width:'20px'}}/>  
                                            {formatNumber(leaders[key].totalEarned)} AZR
                                            </span>
                                            </div>
                                    </div>
                                    
                                    <h4 className="me-2 text-white-50">#{parseInt(key)+1}</h4>

                                 </div>
                        ))
                    }
                    {Object.values(leaders).includes(currentUser.tgID ) && (
                          <div className="specials  rounded p-3 py-1 text-white mb-2 d-flex align-items-center justify-content-between">
                          <img src={currentUser.photo} style={{width:'40px'}}/>
                          <div className=" ms-2 flex-fill">
                                 <p className="mb-1"><i className="fa fa-angle-up text-main"></i> {currentUser.tgusername}</p>
                                 <div className="d-flex align-items-center text-sm w-75">
                                     <span className="fw-500 text-gold"><img src={goldStar} className="me-1" style={{width:'20px'}}/>  
                                     {formatNumber(currentUser.totalEarned)} AZR
                                     </span>
                                     </div>
                             </div>
                             
                             <h4 className="me-2 text-white-50">#{currentUser.ranking}</h4>

                          </div>
                    )}
                    


            </div>

    )
}