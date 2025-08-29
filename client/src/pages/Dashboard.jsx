import React, { useEffect, useState, useContext, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import goldCoin from '../img/coinstack.png'
import eco from '../img/ecosystem.jpg'
import logo from '../img/coinstar.png'
import CountUp from 'react-countup';
import { AuthContext } from "../context/authContext";
import { apiRequest } from "../services/api";
import Countdown from 'react-countdown'
import ConfettiExplosion from 'react-confetti-explosion'
//import DOTS from 'vanta/dist/vanta.dots.min'

export default function Dashboard() {
    /*    
       useEffect(() => {
          DOTS({
              el: '#vanta',
              showLines:false,
              mouseControls: true,
              touchControls: true,
              gyroControls: false,
              backgroundColor:'#015535',
              color:'#00804f',
              color2:'#00804f',
              
          })
      })    */
    const { currentUser, loadData, notifiers } = useContext(AuthContext);

    const [isLoading, setIsLoading] = useState(false);

    const [countdownDone, setCountdownDone] = useState(false)
    const [newClaim, setNewClaim] = useState(Math.abs(currentUser.lastClaimed + 60));
    const [activeNotifier, setActiveNotifier] = useState(null)

    const location = useLocation();

    const [isExploding, setIsExploding] = useState(false);

    //const offcanvasElement = useRef(null)
    const getStoredNot = localStorage.getItem('notifier') || null;

    const levels={1:{'title':'Ignition of Awareness','min':1000,'max':3000},
    2:{'title':'Eco Explore','min':3000,'max':10000},
    3:{'title':'Foundation of Mechanics','min':10000,'max':30000},
    4:{'title':'Urban Change Catalyst','min':30000,'max':120000},
    5:{'title':'Sustainable Engineer','min':120000,'max':750000},
    6:{'title':'Grid of Green','min':750000,'max':6000000},
    7:{'title':'Sustainability Shield','min':6000000,'max':60000000},
    8:{'title':'Blueprint of the Future','min':60000000,'max':600000000},
    9:{'title':'Regions of Renewal','min':600000000,'max':6000000000},
    10:{'title':'Legacy of Green Leaders','min':6000000000,'max':60000000000}
    }

    const showNotification = () => {

        if (activeNotifier && getStoredNot !== notifiers[activeNotifier]?.notID) {

            if (offcanvasRef.current) {
                const offcanvas = new bootstrap.Offcanvas(offcanvasRef.current);
                localStorage.setItem("notifier", notifiers[activeNotifier]?.notID);
                offcanvas.show();
            }
        }
    }


    useEffect(() => {
        if (location.state) {
            const { success } = location.state;

            if (success) {
                setIsExploding(true)
            }
        }
    }, [location.state]);
    useEffect(() => {
        setTimeout(() => {
            showNotification()
        }, 6000)
    }, [activeNotifier])

    useEffect(() => {
        Object.keys(notifiers).map((key) => {

            if (notifiers[key].notID !== getStoredNot) {

                setActiveNotifier(key);
                return;
            }
        })
    }, [])

    const bootstrap = window.bootstrap;
    const offcanvasRef = useRef(null);



    const handleClaimReward = async () => {

        setIsLoading(true);

        try {
            const res = await apiRequest("put", "/claimreward", { userID: currentUser.userID, tgID: currentUser.tgID, lastClaimed: true });
            if (res.success) {

                await loadData(currentUser.userID, currentUser.tgID)
                setNewClaim(Math.floor(Date.now() / 1000) + 60)
                setCountdownDone(false)


            }
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoading(false);
            if (countdownDone === false) {
                setIsExploding(true)
            }

        }
    }


    return (
        <>
            <div className="container d-flex flex-column justify-content-between pt-2" id="">
                
                <div><div className="d-flex justify-content-between mb-0">
                    <Link to="/leaderboard" className='flex-fill'>
                        <div className="trp text-center rounded rounded-lg px-4 pb-1">

                            <small className='text-warning text-sm'>Ranking</small>
                            <div className="text-white text-sm"><i className='fa fa-arrow-up'></i> <CountUp end={currentUser.ranking} />
                            </div>

                        </div>
                    </Link>

                    <div className="trp text-center rounded rounded-lg px-4 pb-1 flex-fill mx-1">

                        <small className='text-info text-sm'>Streaks</small>
                        <div className="text-white text-sm"><i className="fas fa-bolt text-gold"></i>{currentUser.streaks}/10
                        </div>

                    </div>

                    <Link to="/levels" className='flex-fill'>
                        <div className="trp text-center rounded rounded-lg px-4 pb-1">

                            <small className='text-pink text-sm'>Level</small>
                            <div className="text-white text-sm"><i className="fas text-white fa-dashboard"></i> Level {currentUser.level}
                            </div>

                        </div>
                    </Link>

                </div>

               
                <div className="sub-header trp py-3 px-4 d-flex align-items-center justify-content-center mb-3 mt-1">
                    <img className="me-2 mb-2" src={goldCoin} style={{ width: '50px', height: '50px' }} /><h1 className="fw-bold text-white">
                        <CountUp seperator="," end={currentUser.balance} /> <span className="text-main text-sm">AZR</span></h1>

                </div>
                    <div className='mx-2'>
                    <div className='d-flex justify-content-between mb-1'>
                    <Link to="/levels"><small className='text-white-50 text-sm'><i className="fa fa-dashboard"></i> {levels[currentUser.level].title} <i className='fa fa-angle-right'></i></small></Link>
                    <small className='text-white-50 text-sm'>{currentUser.level}/15</small>
                    </div>
                    

                <div className="progress bg-dark shadow" style={{ height: '15px' }}>
                    <div className="progress-bar progress-bar-gradient rounded rounded-lg" role="progressbar" style={{ width: `${(currentUser.balance/levels[currentUser.level].max)*100}%` }} ></div>
                </div>
                </div>
                </div>


                <div className="mx-3 mt-3  align-self-center overflow-hidden">
                    {/*<div style={{ height: '160px' }} >
                        <img src={eco} className="w-100 h-100" style={{ objectFit: 'cover' }} alt="" />
                    </div>*/}
                    <div className="text-center p-3 px-4">
                        <img src={logo} height={'150px'}/>
                        
                        {/* <h1 className="text-white display-6 fw-bold mb-0">8:00:00 <span className="text-white">AZR</span></h1>
                     */}

                        {isLoading ?
                            <><p className="text-white text-sm my-4">Claiming your reward...</p>
                            <button className="shadow btn-main w-100 align-self-end mb-3 text-white-50"><i className="fa fa-spinner fa-spin"></i></button>
                            </>
                            :
                            <>
                                {newClaim < Math.floor(Date.now() / 1000) || countdownDone === true ?
                                    <>
                                        <p className="text-white-50 text-sm my-4">Claim your daily earnings for today to prevent your streak from restarting</p>

                                        <button className="shadow btn-main w-100 align-self-end mb-3" onClick={handleClaimReward}><img src={goldCoin} height={'15px'}/> Claim Reward</button>
                                    </>
                                    :
                                    <>
                                        <p className="text-white text-sm my-4">You have claimed today's earning. You can check for tasks to earn more</p>

                                        <button className="shadow btn-main w-100 align-self-end mb-3 text-white-50" disabled ><i className="fa fa-clock fa-fade"></i> Next claim:  <Countdown date={(newClaim * 1000)} onComplete={() => { setCountdownDone(true) }} /></button>

                                    </>
                                }
                            </>
                        }

                    </div>

                </div>
                <div></div>
            </div>
            {activeNotifier && (
                <div ref={offcanvasRef} className="offcanvas offcanvas-bottom notifier shadow py-5 px-3" tabIndex="-1" id="offcanvasBottom" aria-labelledby="offcanvasBottomLabel">

                    <div className="offcanvas-body small text-center">

                        <img alt="" src={`http://azura/${notifiers[activeNotifier]?.icon}`} className="fa-bounce" style={{ maxWidth: '180px', height: 'auto' }} />


                        <h1 className="display-5 text-white fw-400 mt-3">
                            {notifiers[activeNotifier]?.title}
                        </h1>

                        <p className="my-3 text-white-50 fw-light fs-6">{notifiers[activeNotifier]?.subtitle}</p>

                        {/*<button className="shadow btn btn-main w-100 align-self-end mt-3 text-white" disabled><i className="fa fa-spin fa-spinner"></i></button>*/}

                    </div>
                </div>
            )}
        </>
    )
}