
import React, { useEffect, useState, useContext } from 'react'
import coinStack from '../img/coinstack.png'
import { AuthContext } from "../context/authContext";
import { apiRequest } from "../services/api";
import ConfettiExplosion from 'react-confetti-explosion'
import { useNavigate } from "react-router-dom";


export default function Tasks() {


    const { currentUser, tasks, loadData } = useContext(AuthContext);

    const [activeTask, setActiveTask] = useState(0);

    const tasksCompleted = JSON.parse(currentUser.tasks)

    const [isTaskLoading, setIsTaskLoading] = useState(false);
    const inviteArray = [1, 3, 5, 10, 15, 20]
    const invitePay=[20000,70000,160000,350000,900000,1000000]
    const [isExploding, setIsExploding]=useState(false);
    const navigate = useNavigate();
    const startTask = async (id, type) => {

        setIsTaskLoading(true);
       

        try {
            const res = await apiRequest("put", "/savetask", { userID: currentUser.userID, tgID: currentUser.tgID, taskID: id });
            
            if (type === 'start') {
                window.location.href = tasks[activeTask].url
                
            }
            
            if (res.success) {
                
                await loadData(currentUser.userID, currentUser.tgID)
                if(res.taskDone===true){
                    setIsTaskLoading(false);
                
                    navigate('/dashboard', { state: {success:true} });
                }

            }
        } catch (err) {

            console.log(err);
        } finally {
            
            setIsTaskLoading(false);
        }

    }

    return (


        <div className="container pt-2" >
            <h1 className="display-5 text-white fw-400">
                Complete Tasks
                <br />
                Earn More
            </h1>


            <div className='trp py-1 px-2 mt-4 rounded-lg'>
                <ul className="nav nav-tabs border-0 w-100 d-flex align-items-center" id="myTab" role="tablist">
                    <li className="nav-item w-50" role="presentation">
                        <div className={`active text-center w-100 border-0 text-white`} id="home-tab" data-bs-toggle="tab" data-bs-target="#home" type="button" role="tab" aria-controls="home" aria-selected="true"> Tasks </div>
                    </li>
                    <li className="nav-item w-50 text-center d-flex align-items-center" role="presentation">
                        <div className={`text-center w-100 border-0 text-white`} id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile" type="button" role="tab" aria-controls="profile" aria-selected="false" >Invites</div>
                    </li>
                </ul>
            </div>

            <div className="tab-content mt-4" id="myTabContent">
                <div className="tab-pane fade show active" id="home" role="tabpanel" aria-labelledby="home-tab">
                    <p className='text-main fw-500 text-md'>Specials</p>

                    {Object.keys(tasks).filter(key => tasks[key].type === 'specials').length > 0 ? (
                        Object.keys(tasks).map((key) => (
                            tasks[key].type === 'specials' && (
                                <div key={tasks[key].id} className="specials p-3 text-white mb-2 d-flex align-items-center justify-content-between">
                                    <img src={`${tasks[key].icon}`} style={{ width: '50px', height: '50px' }} />
                                    <div className="ms-3 flex-fill">
                                        <p className="mb-1">{tasks[key].title}</p>
                                        <span className="fw-500 text-gold"><i className="fa fa-trophy"></i> {tasks[key].reward} AZR</span>

                                    </div>
                                    {tasksCompleted[tasks[key].taskID] === 'done' ? (
                                        <i className="fa fa-check-circle text-white-50"></i>
                                    ) : (
                                        <i className="fa fa-angle-right text-white-50" data-bs-toggle="offcanvas" data-bs-target="#offcanvasBottom" aria-controls="offcanvasBottom" onClick={() => { setActiveTask(key) }}></i>
                                    )}
                                </div>
                            )
                        ))
                    ) : (
                        <div className="text-center text-white trp py-2 px-5"><i className="fa fa-bolt"></i> No special tasks yet</div>
                    )}

                    <p className='text-main fw-500 text-md mt-4'>New Tasks</p>
                    {Object.keys(tasks).filter(key => tasks[key].type === 'regular').length > 0 ? (
                        Object.keys(tasks).map((key) => (
                            tasks[key].type === 'regular' && (
                                <div key={tasks[key].id} className="trp rounded-sm p-3 text-white mb-2 d-flex align-items-center justify-content-between">
                                    <img src={`${tasks[key].icon}`} style={{ width: '50px', height: '50px' }} />
                                    <div className="ms-3 flex-fill">
                                        <p className="mb-1">{tasks[key].title}</p>
                                        <span className="fw-500 text-gold"><i className="fa fa-trophy"></i> {tasks[key].reward} AZR</span>
                                    </div>
                                    {tasksCompleted[tasks[key].taskID] === 'done' ? (
                                        <i className="fa fa-check-circle text-white-50"></i>
                                    ) : (
                                        <i className="fa fa-angle-right text-white-50" data-bs-toggle="offcanvas" data-bs-target="#offcanvasBottom" aria-controls="offcanvasBottom" onClick={() => { setActiveTask(key) }}></i>
                                    )}

                                </div>
                            )
                        ))
                    ) : (
                        <div className="text-center text-white trp py-2 px-5"><i className="fa fa-bolt"></i> No new tasks available</div>
                    )}


                </div>
                <div className="tab-pane fade" id="profile" role="tabpanel" aria-labelledby="profile-tab">
                    {inviteArray.map((invites, index) => (
                        <div key={index} className="trp-main rounded-3 p-3 px-3 text-white mb-3">
                            <div className="d-flex align-items-center justify-content-between">
                                <div className="flex-fill">
                                    <p className="mb-1 fw-500">Invite {invites} Friend</p>
                                    <span className="text-gold"><img src={coinStack} className="me-3" style={{ width: '15px', height: '15px' }} /> + {invitePay[index]} AZR</span>

                                </div>
                                {currentUser.invites >= invites && (
                                    <button className="btn bg-main rounded text-white px-4 border-0 text-md" disabled>Claimed <i className="fa fa-check-circle"></i></button>
                                )}

                            </div>
                            <div className="progress my-2 bg-main">
                                <div className="progress-bar progress-bar-gradient rounded-sm" role="progressbar" style={{ width: `${(currentUser.invites / invites) * 100}%` }} aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>

                        </div>

                    ))}
                </div>

            </div>

            
            <div className="offcanvas offcanvas-bottom notifier shadow py-4 px-3 main-bg" tabIndex="-1" id="offcanvasBottom" aria-labelledby="offcanvasBottomLabel">
                    
                <div className="offcanvas-body small text-center">

                    <img src={`${tasks[activeTask].icon}`} style={{ width: '60px', height: '60px' }} />


                    <h1 className="display-5 text-white fw-400 mt-3">
                        {tasks[activeTask].title}
                    </h1>

                    <p className=" my-3 text-white-50 fw-light">{tasks[activeTask].subTitle}</p>

                    {!isTaskLoading ? (
                        tasksCompleted[tasks[activeTask].taskID] === 'done' ? (
                            <>
                                <button className="shadow btn btn-main w-100 align-self-end mt-3 text-white" disabled>Completed <i className="fa fa-check-circle"></i></button>
                            </>
                        ) : (
                            <><button className="shadow btn btn-main w-100 align-self-end mt-3" onClick={() => startTask(tasks[activeTask].taskID, 'start')}>Start</button>
                                {tasks[activeTask].taskID in tasksCompleted && (
                                    tasksCompleted[tasks[activeTask].taskID] < (Date.now() / 1000) && (
                                        <button className="shadow btn btn-main trp w-100 align-self-end text-white mt-3" onClick={() => startTask(tasks[activeTask].taskID, 'verify')}>Check </button>
                                    ))}
                            </>
                        )
                    )
                        :
                        (
                            <button className="shadow btn btn-main w-100 align-self-end mt-3 text-white" disabled><i className="fa fa-spin fa-spinner"></i></button>
                        )}

                </div>
            </div>
        </div >

    )
}