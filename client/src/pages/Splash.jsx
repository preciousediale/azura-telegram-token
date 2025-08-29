import React, { useEffect, useState, useContext} from "react";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import logo from '../img/logo.png'

const Splash = () => {
    const [isLoading, setIsLoading] = useState(true);
    //const [refID, setRefID]=useState(null);
    //const [tgData, setTGData]=useState(null);
    const { createUserSession, error } = useContext(AuthContext);
    const navigate = useNavigate();

    //demo purpose
    const refID='123243434'
    const tgData={}

   /* useEffect(() => {
    const url=window.location.href;
    const fragment=url.split('#')[1];
    
    if(fragment){
        
        const params=new URLSearchParams(fragment)
        const tgWeb=params.get('tgWebAppData');
        
        if(tgWeb){
            const decodeData=decodeURIComponent(tgWeb)

            const userParam=new URLSearchParams(decodeData).get('user');
            
            if(userParam){
                const user=JSON.parse(userParam);

                setTGData(user)
            }
        }

    }
    const checkRefUrl=new URLSearchParams(window.location.search);
    const refID=checkRefUrl.get('tgWebAppStartParam') || '';
    setRefID(refID)
},[])*/

    
    

    useEffect(() => {
        
        const initializeApp = async () => {
            
            try {
                
                await createUserSession(refID,tgData); // Attempt to create/load user session
                
                setTimeout(() => setIsLoading(false), 3000); // Show splash screen for 3 seconds
            } catch (err) {
                
                console.error("Error during initialization:", err);
            }
        };
       // Only run initializeApp when tgData and refID are available
       if (tgData) {
        initializeApp();
    }
}, [createUserSession, tgData, refID]); // Added tgData and refID as dependencies

    

    useEffect(() => {
        if (!isLoading && error==null) {
            navigate("/dashboard");
        }
    }, [isLoading, navigate]);

    return (
        <div className="d-flex justify-content-center align-items-center h-100">
            <div className="text-center">
                <img
                    src={logo}
                    style={{ width: "250px", height: "auto" }}
                    className="fa-fade"
                    alt="Loading"
                />
                <h1 className="text-white mt-5">Azura Token</h1>
                <p className="text-white">The African Economic Revolution</p>
                {error && <p className="text-danger">{error}</p>}
            </div>
        </div>
    );
};

export default Splash;
