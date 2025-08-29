const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const Joi = require('joi'); // For validation
const app = express();

const port = process.env.PORT || 5000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());

// Database Connection Pool
const pool = mysql.createPool({
    connectionLimit: 10,
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'azura',
});

// Utility to handle database queries
const query = (sql, params) =>
    new Promise((resolve, reject) => {
        pool.getConnection((err, connection) => {
            if (err) return reject(err);
            connection.query(sql, params, (error, results) => {
                connection.release();
                if (error) return reject(error);
                resolve(results);
            });
        });
    });

    const seconds =(timestamp)=>{
        return Math.floor(timestamp / 1000);
    }
// Routes

    const level=(earned)=>{ 
        
        let level=1;
        let bonus=1000;
        if(earned>3000 && earned<=10000){
            level=2;
            bonus=3000;
        }
        else if(earned>10000 && earned <=30000){
            level=3
            bonus=10000;
        }
        else if(earned>30000 && earned <=120000){
            level=4
            bonus=30000;
        }
        else if(earned>120000 && earned <=750000){
            level=5
            bonus=120000
        }
        else if(earned>750000 && earned <=6000000){
            level=6
            bonus=1000000;
        }
        else if(earned>6000000 && earned <=60000000){
            level=7;
            bonus=10000000
        }
        else if(earned>60000000 && earned <=600000000){
            level=8;
            bonus=80000000
        }
        
        else if(earned>60000000 && earned <=6000000000){
            level=9;
            bonus=1000000000
        }
        
        else if(earned>60000000000){
            level=10
            bonus=10000000000
        }
        return [level,bonus];
    }

// GET: Fetch user data
app.get('/server/', async (req, res) => {
    const { tgID, userID } = req.query; // Use query params for better semantics

    try {
        if (!tgID || !userID) {
            return res.status(400).json({ error: 'required params missing' });
        }
        
        const rows = await query('SELECT *, (SELECT COUNT(*) FROM users_data b WHERE b.totalEarned>a.totalEarned)+5001 as ranking FROM users_data a WHERE a.userID = ? AND a.tgID = ?', [userID, tgID]);
        
        res.json({ success: true, data: rows });
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: 'Internal Server Error' });
    }
});



// GET: Fetch user data
app.get('/server/tasks', async (req, res) => {
    const { tgID, userID } = req.query; // Use query params for better semantics
    try {
        if (!tgID || !userID) {
            return res.status(400).json({ error: 'required params missing' });
        }
        const rows = await query('SELECT * FROM tasks ORDER BY id DESC');
        
        res.json({ success: true, data: rows });
    } catch (err) {
    
        res.status(500).json({ error: 'Internal Server Error' });
    }
});



// GET: Fetch notifications
app.get('/server/notifications', async (req, res) => {
    const { tgID, userID } = req.query; // Use query params for better semantics
    try {
        if (!tgID || !userID) {
            return res.status(400).json({ error: 'required params missing' });
        }
        const rows = await query('SELECT * FROM notifier ORDER BY id DESC');
        
        res.json({ success: true, data: rows });
    } catch (err) {
        
        res.status(500).json({ error: 'Internal Server Error' });
    }
});




// GET: Fetch notifications
app.get('/server/leaderboard', async (req, res) => {
    const { tgID, userID } = req.query; // Use query params for better semantics
    try {
        if (!tgID || !userID) {
            return res.status(400).json({ error: 'required params missing' });
        }
        const rows = await query('SELECT tgusername,totalEarned,balance,level,tgID,photo FROM users_data ORDER BY totalEarned DESC limit 8');
        
        res.json({ success: true, data: rows });

    } catch (err) {
        
        res.status(500).json({ error: 'Internal Server Error' });
    }
});


// DELETE: Remove user data
app.delete('/server/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const result = await query('DELETE FROM users_data WHERE id = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: `User with ID ${id} not found` });
        }
        res.json({ success: true, message: `User with ID ${id} has been removed` });
    } catch (err) {
        
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// POST: Add new user
app.post('/server/', async (req, res) => {
    const schema = Joi.object({
        tgusername: Joi.string().required(),
        tgID: Joi.number().required(),
        userID: Joi.string().required(),
        photo: Joi.string().required(),
        refID:Joi.string().allow('').required()
    });

    const { error, value } = schema.validate(req.body);
    
    if (error) {
        
        return res.status(400).json({ error: error.details[0].message });
    }

    try {
        const {refID, tgusername, tgID, userID,photo } = value;
        
        const userData = await query('SELECT * FROM users_data WHERE tgID = ? LIMIT 1', [tgID]);

        if(userData.length===0){

        await query('INSERT INTO users_data (userID, tgID, tgusername,time,inviteID,level,photo) VALUES (?, ?, ?,?,?,1,?)', [userID, tgID, tgusername,seconds(Date.now()),refID,photo]);
        
        if(refID!==''){
        const refData = await query('SELECT * FROM users_data WHERE userID = ? LIMIT 1', [refID]);
        
        if(refData.length!==0){
        //give the referral 5k token bonus
        let balance=5000;
        let invites=(refData[0].invites+1);
        
        //if the referral has gotten upto this number of invites, add additional bonus
        if(invites==1){
            balance=5000+20000
        }
        else if(invites==3){
            balance=5000+70000;
        }
        else if(invites==5){
            balance=5000+160000;
        }
        else if(invites==10){
            balance=5000+350000;
        }
        else if(invites==15){
            balance=5000+900000;
        }
        else if(invites==20){
            balance=5000+1000000;
        }
        else if(invites>20){
            invites=1;
        }
        
        //update the user data
      await query('UPDATE users_data SET balance = (balance+?),totalEarned=(totalEarned+?),level=?,invites=? WHERE userID=?',
                                     [balance,balance, level(refData[0].totalEarned+balance)[0],invites,refID]);
      }
    }

      res.json({ success: true, message: 'New user has been created' });
    }
    else{
        res.json({ success: true, message: 'User already exist',data:userData });
    }

    } catch (err) {
        console.log(err)
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// PUT: claim reward
app.put('/server/claimreward', async (req, res) => {
        const schema = Joi.object({
            tgID: Joi.string().required(),
            userID: Joi.string().required(),
            lastClaimed:Joi.boolean().required(),
        });

    const { error, value} = schema.validate(req.body);
    
    if (error) {
        return res.status(400).json({ error: error.details[0].message});
    }

    try {
        const { tgID, userID, lastClaimed  } = value;
        
        if (!tgID || !userID) {
            return res.status(400).json({ error: 'tgID and userID are required' });
        }

        //get the user data
        const rows = await query('SELECT * FROM users_data WHERE userID = ? AND tgID = ? LIMIT 1', [userID, tgID]);


        let queryString;
        let params;
        
        //get current time stamp
        const timeStamp = seconds(Date.now());

        //set the amount to earn as 5000
        let balance=5000;

        //check if 24hours has reached
        if(lastClaimed && Math.abs(timeStamp-rows[0].lastClaimed)>86400){

           //get the current daily streak of the user
           let streaks=rows[0].streaks;

           //get the number of streaks the user has completed
           let cstreaks=rows[0].cstreaks;
           
           //if the user did not claim reward after 24hours, restart the streak
           if((timeStamp-rows[0].lastClaimed)>(86400*2)){
            streaks=1;
           }
           else {

            //if the streaks is upto 10 days, restart it
            if(rows[0].streaks>=10){
                streaks=1;
                //one streak cycle has been completed
                cstreaks=cstreaks+1;
            }
            else{
                streaks=rows[0].streaks+1;   
            }
           }
            
           //give 10% referral earning bonus
           let refEarnings=0;
           //if the user has a referral
           if(rows[0].inviteID!=''){

            refEarnings=500;
            await query('UPDATE users_data SET balance=(balance+500), totalEarned=(totalEarned+500) WHERE userID=?',[rows[0].inviteID])

            }
            
            const activeLevel=level(rows[0].totalEarned+5000);
            
            let lastLevel=rows[0].lastLevel;

            
            const currentLevel=activeLevel[0]

            if(currentLevel>lastLevel){
                balance=balance+activeLevel[1];
                lastLevel=currentLevel;
            }


           //update the user data
           queryString='UPDATE users_data SET balance = (balance+?),totalEarned=(totalEarned+?),lastClaimed=?,streaks=?,cstreaks=?,refEarnings=(refEarnings+?),level=?,lastLevel=? WHERE userID = ? AND tgID=?';
           params=[balance,balance, timeStamp,streaks,cstreaks,refEarnings, currentLevel,lastLevel,userID,tgID]

           
           
        }
        else {
           return res.status(404).json({ error: `Reward is not yet due` });
        }
        
        const result = await query(queryString, params);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: `User not found` });
        }

        res.json({ success: true, message: 'User balance has been updated' });
    } catch (err) {
        
        res.status(500).json({ error: 'Internal Server Error' });
    }
});




// PUT: save task
app.put('/server/savetask', async (req, res) => {
    const schema = Joi.object({
        tgID: Joi.string().required(),
        userID: Joi.string().required(),
        taskID: Joi.string().required()
    });

const { error, value} = schema.validate(req.body);

if (error) {
    
    return res.status(400).json({ error: error.details[0].message});
}

try {
    
    const { tgID, userID,taskID} = value;
    
    if (!tgID || !userID || !taskID) {
    
        return res.status(400).json({ error: 'parameters are required' });
    }
    let taskDone=false;
    //get task data and user data
    const user_data = await query('SELECT * FROM users_data WHERE userID = ? AND tgID = ? LIMIT 1', [userID, tgID]);
    const task_data = await query('SELECT reward FROM tasks WHERE taskID = ? LIMIT 1', [taskID]);
    
    //if no task found
    if(task_data.length===0){
        
        return res.status(400).json({ error: 'Task not found' });
    }

    //get the completed tasks from user data and convert it to json object
    const tasks=JSON.parse(user_data[0].tasks);
    let queryString;
    let params;
    
    //check if task id is in the user record of tasks, if the object value is done, it means the user can
    //not perform the task again, or if the time is not upto 2mins, the user will not be able to complete the task
    if((taskID in tasks) && (tasks[taskID]==='done' || (tasks[taskID]+120>seconds(Date.now())))){
        
        return res.status(400).json({ error: 'Task exist already' });
    
    }
    //if requirements passed, we can now update the tasks and user data
    else if((taskID in tasks) && (tasks[taskID]+120)<seconds(Date.now())){
        tasks[taskID]='done'
        taskDone=true;
        queryString='UPDATE users_data SET balance = (balance+?), totalEarned=(totalEarned+?),tasks=? WHERE userID = ? AND tgID=?';
        params= [task_data[0].reward,task_data[0].reward,JSON.stringify(tasks),userID,tgID]
        
        
    }
    //this is the first time the user clicked on the start task button, we save it to keep record of the time the button was clicked so the user can wait 
    //for 2minutes before collecting reward
    else {
            queryString='UPDATE users_data SET tasks=?  WHERE userID = ? AND tgID=?';
            tasks[taskID]=seconds(Date.now());
            params= [JSON.stringify(tasks),userID,tgID]  
        
        } 
        
    const result=await query(queryString, params)
    if (result.affectedRows === 0) {
        return res.status(404).json({ error: `User not found` });
        
    }

    res.json({ success: true, message: 'User info has been updated',data:task_data,taskDone:taskDone});
} catch (err) {
    
    res.status(500).json({ error: 'Internal Server Error' });

}
});



// Error Middleware (Catch-All)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start Server
app.listen(port, () => console.log(`Server running on port ${port}`));
