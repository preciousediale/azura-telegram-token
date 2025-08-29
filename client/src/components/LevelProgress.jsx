import React from 'react'


export default function LevelProgress({earned,max,cLevel,level}) {
    return (
        <>
        {cLevel===level ? 
        (<>
        
            <div className="progress bg-dark shadow" style={{height:'9px'}}>
                <div className="progress-bar bg-warning" role="progressbar" style={{ width: `${(earned / max) * 100}%` }} ></div>
            </div>
        
        </>)
        :
        (<></>)}
        </>
    )
}
