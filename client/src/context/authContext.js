import React, { createContext, useState, useEffect, useCallback } from "react";
import { apiRequest } from "../services/api";
import { v4 as uuidv4 } from "uuid";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(() => {
        try {
            const storedUser = localStorage.getItem("user");
            return storedUser ? JSON.parse(storedUser) : null;
        } catch (error) {
            console.error("Error parsing user from localStorage:", error);
            return null;
        }
    });

    const [tasks, setTasks] = useState(() => {
        const storedTasks = localStorage.getItem("tasks");
        return storedTasks ? JSON.parse(storedTasks) : null;
    });

    const [notifiers, setNotifiers] = useState(() => {
        const storedNot = localStorage.getItem("notifiers");
        return storedNot ? JSON.parse(storedNot) : null;
    });
    const [leaders, setLeaders] = useState(() => {
        const storedNot = localStorage.getItem("leaders");
        return storedNot ? JSON.parse(storedNot) : null;
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);


    // Load user data from the server
    const loadData = useCallback(async (userID, tgID) => {
        setLoading(true);
        setError(null);


        try {
            const userData = await apiRequest("get", "/", null, { userID, tgID });
            setCurrentUser(userData.data[0]);

            const tasks = await apiRequest("get", "/tasks", null, { userID: userID, tgID: tgID })
            setTasks(tasks.data);

            const notifiers = await apiRequest("get", "/notifications", null, { userID: userID, tgID: tgID })
            setNotifiers(notifiers.data);

            const leaders = await apiRequest("get", "/leaderboard", null, { userID: userID, tgID: tgID })
            setLeaders(leaders.data);

        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const createUserSession = useCallback(async (refID, tgData) => {
        setLoading(true);
        setError(null);

        if (!currentUser) {

            const tgID = tgData?.id || uuidv4();

            const uuid = uuidv4();  // Generate a UUID
            const short= uuid.replace(/-/g, '').substring(0, 10);  // Remove hyphens and take the first 8 characters
            const userID = 'usr_'+tgID.toString().substring(0,3)+short // Take first 8 characters of the Base64 string

            const userData = {
                userID: userID,
                tgID: tgID,
                tgusername: tgData?.first_name || userID,
                refID: refID,
                photo:tgData?.photo_url || '/logo.png'
            };
            
            try {
                const signup = await apiRequest("post", "/", userData);
                console.log(signup)
                if(signup.data){
                const userData=signup.data[0]
                await loadData(userData.userID, userData.tgID); // Load user after creation
                }
                else{
                await loadData(userID, tgID); // Load user after creation
                }
            } catch (err) {

                setError(err);

            } finally {

                setLoading(false);
            }

        } else {
            const { userID, tgID } = currentUser;
            await loadData(userID, tgID); // Reload user data if already exists

        }
    }, [currentUser, loadData]);



    // Persist user in local storage
    useEffect(() => {
        localStorage.setItem("user", JSON.stringify(currentUser));
        localStorage.setItem("tasks", JSON.stringify(tasks));
        localStorage.setItem("notifiers", JSON.stringify(notifiers));
        localStorage.setItem("leaders", JSON.stringify(leaders));
    }, [currentUser]);

    return (
        <AuthContext.Provider
            value={{ currentUser, loadData, tasks, createUserSession, notifiers, loading, error, leaders }}
        >
            {children}
        </AuthContext.Provider>
    );
};
