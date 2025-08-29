/* import React from 'react'
import coinStack from '../img/coinstack.png'

import level1 from '../img/levels/1.png'
import level2 from '../img/levels/2.png'
import level3 from '../img/levels/3.png'
import level4 from '../img/levels/3.png'
import level5 from '../img/levels/3.png'
import level6 from '../img/levels/3.png'
import level7 from '../img/levels/3.png'
import level8 from '../img/levels/3.png'
import level9 from '../img/levels/3.png'
import level10 from '../img/levels/3.png'
import LevelProgress from './LevelProgress'

export default function Level(cLevel, level, range, reward, story, earned, max,title) {
    return (

        <div className={`carousel-item ${cLevel == 1 ? 'active' : ''}`}>
            <h4 className="text-white">{title}</h4>
            <h6 className="text-white-50"><img src={coinStack} style={{ width: '20px' }} /> {range} </h6>
            <img src={level1} className="w-75" />
            <div className="text-center text-white-50 text-sm">REWARD <i className="fa text-main fa-fade fa-question-circle" data-bs-toggle="collapse" href="#collapse1"></i></div>
            <p className={`fw-bold text-md ${cLevel <= 1 ? 'text-white-50' : 'text-main'}`}>
                <i className="fa fa-shield text-light"></i> {reward}

            </p>
            <LevelProgress earned={earned} max={max} cLevel={cLevel} level={level} />
            <p id="collapse1" className="trp p-2 rounded collapse text-white text-sm px-2 text-justify">
            Arin steps onto the path of innovation with a spark—a moment of inspiration sparked by the limitations of traditional fuel sources. Standing in a quiet garden at dusk, a simple idea blooms in his mind: What if energy could be as clean and boundless as nature itself? Driven by this vision, Arin begins to research sustainable energy alternatives, discovering CNG and EV technology as viable solutions.
                                With a notebook filled with sketches and dreams,
                                Arin embarks on his journey to bring change to his world
            </p>
        </div>
    )
}
 */