import React, { useState, useContext } from 'react'
import coinStar from '../img/coinstar.png'
import { AuthContext } from "../context/authContext";

export default function Invite() {


    const [copySuccess, setCopySuccess] = useState('Copy');
    const { currentUser} = useContext(AuthContext);
    const inviteUrl = `Join Azura Token https://t.me/AzuraGoBot?start=${currentUser.userID}`;

    const handleInviteCopy = () => {
        navigator.clipboard.writeText(inviteUrl)
            .then(() => {
                setCopySuccess('Copied');
                // Optional: Reset the success message after a short delay
                setTimeout(() => setCopySuccess('Copy'), 2000);
            })
            .catch((err) => {
                console.error('Failed to copy: ', err);
                setCopySuccess('Failed to copy');
            });
    };

    return (

        <div className="container pt-5">

            <h1 className="display-1 text-white fw-400 mt-3">
                Invite Friends
                <br />
                Earn Rewards
            </h1>

            <div className="mt-4 trp p-4 rounded-3">

                <p className="text-md fw-500 text-white-50 ">HOW IT WORKS</p>
                <ul className="ps-3 text-white">
                    <li className="mb-3 fw-500">Share your Invite Link<br className="mb-0" />
                        <span className="text-sm text-white-50">Tell your friends about Azura Token</span>
                    </li>
                    <li className="mb-3 fw-500">Your Friends join Azura Token<br className="mb-0" />
                        <span className="text-sm text-white-50">They start mining azura token</span>
                    </li>
                    <li className="mb-3 fw-500">You get rewarded<br className="mb-0" />
                        <span className="text-sm text-white-50">After reaching referral milestones</span>
                    </li>

                </ul>
                {/* <h1 className="text-white display-6 fw-bold mb-0">8:00:00 <span className="text-white">AZR</span></h1>
     */}


            </div>

            <button data-bs-toggle="offcanvas" data-bs-target="#offcanvasBottom" aria-controls="offcanvasBottom" className="shadow btn btn-main w-100 align-self-end my-3">Get Invite Link</button>



            <div className="offcanvas offcanvas-bottom notifier shadow py-4 px-3" tabIndex="-1" id="offcanvasBottom" aria-labelledby="offcanvasBottomLabel">

                <div className="offcanvas-body small text-center">

                    <img alt="" src={coinStar} style={{ width: '60px', height: '60px' }} />


                    <h1 className="display-5 text-white fw-400 mt-3">
                        Invite Friends
                        <br />
                        and Earn <br /> Rewards
                    </h1>

                    <p className="text-md my-3 text-white-50 fw-light">You can earn more from Azura Token when you invite your friends to the platform</p>
                    <a href={`https://telegram.me/share?text=${inviteUrl}`} className="shadow btn btn-main w-100 align-self-end mt-3">Send</a>
                    <button className="shadow btn btn-main w-100 align-self-end text-white mt-3" onClick={handleInviteCopy}>{copySuccess!=='' && (copySuccess)} </button>
                </div>
            </div>
        </div>


    )
}