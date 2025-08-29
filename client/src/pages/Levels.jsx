
import React, { useEffect, useState, useContext, useRef } from 'react'

import coinStack from '../img/coinstack.png'

import level1 from '../img/levels/1.png'
import level2 from '../img/levels/2.png'
import level3 from '../img/levels/3.png'
import level4 from '../img/levels/4.png'
import level5 from '../img/levels/5.png'
import level6 from '../img/levels/6.png'
import level7 from '../img/levels/7.png'
import level8 from '../img/levels/8.png'
import level9 from '../img/levels/9.png'
import level10 from '../img/levels/10.png'
import { AuthContext } from "../context/authContext";
import LevelProgress from '../components/LevelProgress'
//import Level from '../components/Level'

export default function Levels() {

    const { currentUser } = useContext(AuthContext);
    const cLevel = currentUser.level;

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
    return (

        <div className="container d-flex align-items-center justify-content-center" >

            <div className="text-center mt-5 ">

                <div id="carouselExample" className="carousel slide" style={{ height: '100%' }}>
                    <div className="carousel-inner px-3">

                        {/* <Level title={`Ignition of Awareness`} level={1} cLevel={cLevel} max={3000} range={`1000 - 3000`} earned={currentUser.totalEarned} reward={`SPARK OF INNOVATION | 1000 AZR`}/> */}


                        <div className={`carousel-item ${currentUser.level ===1 ? 'active' : ''}`}>
                            <h4 className="text-white">Ignition of Awareness</h4>
                            <h6 className="text-white-50"><img src={coinStack} style={{ width: '20px' }} /> 1000 - 3000 </h6>
                            <img src={level1} className="w-75" />
                            <div className="text-center text-white-50 text-sm">REWARD <i className="fa text-main fa-fade fa-question-circle" data-bs-toggle="collapse" href="#collapse1"></i></div>
                            <p className={`fw-bold text-md ${currentUser.level<=1 ? 'text-white-50':'text-main'}`}>
                                <i className="fa fa-shield text-light"></i> SPARK OF INNOVATION | 1000 AZR

                            </p>
                            <LevelProgress earned={currentUser.totalEarned} max={3000} cLevel={currentUser.level} level={1}/>
                            <p id="collapse1" className="trp p-2 rounded collapse text-white text-sm px-2 text-justify">
                                Arin steps onto the path of innovation with a spark—a moment of inspiration sparked by the limitations of traditional fuel sources. Standing in a quiet garden at dusk, a simple idea blooms in his mind: What if energy could be as clean and boundless as nature itself? Driven by this vision, Arin begins to research sustainable energy alternatives, discovering CNG and EV technology as viable solutions.
                                With a notebook filled with sketches and dreams,
                                Arin embarks on his journey to bring change to his world
                            </p>
                        </div>


                        <div className={`carousel-item ${currentUser.level ===2 ? 'active' : ''}`}>
                            <h4 className="text-white">Eco Explorer</h4>
                            <h6 className="text-white-50"><img src={coinStack} style={{ width: '20px' }} /> 3,000 - 10,000 </h6>
                            <img src={level2} className="w-75" />
                            <div className="text-center text-white-50 text-sm">REWARD <i className="fa text-main fa-fade fa-question-circle" data-bs-toggle="collapse" href="#collapse1"></i></div>
                            <p className={`fw-bold text-md ${currentUser.level<=2 ? 'text-white-50':'text-main'}`}>
                                <i className="fa fa-shield text-light"></i> GREEN TRAIL BLAZER | 3000 AZR
                            </p>
                            <LevelProgress earned={currentUser.totalEarned} max={10000} cLevel={currentUser.level} level={2}/>

                            <p id="collapse1" className="trp p-2 rounded collapse text-white text-sm px-2 text-justify">
                                Guided by newfound determination, Arin sets out to explore the world of eco-friendly technology. He visits bustling cities and remote towns in Africa and around the world, observing the impact of clean energy solutions firsthand. From solar panels gleaming atop city skyscrapers to wind turbines whirring in rural fields, Arin feels a thrill of possibility with every new discovery. He buys his first electric vehicle and roams the roads, testing the limits of this newfound technology, realizing he’s only scratched the surface of what’s possible. He knew it was going to be a very long journey, but…Arin is determined to take it.
                            </p>
                        </div>

                        <div className={`carousel-item ${currentUser.level ===3 ? 'active' : ''}`}>
                            <h4 className="text-white">Foundation of Mechanics</h4>
                            <h6 className="text-white-50"><img src={coinStack} style={{ width: '20px' }} /> 10,000 - 30,000 </h6>
                            <img src={level3} className="w-75" />
                            <div className="text-center text-white-50 text-sm">REWARD <i className="fa text-main fa-fade fa-question-circle" data-bs-toggle="collapse" href="#collapse1"></i></div>
                            <p className={`fw-bold text-md ${currentUser.level<=3 ? 'text-white-50':'text-main'}`}>
                                <i className="fa fa-shield text-light"></i> Green Apprentice Badge | 10,000 AZR

                            </p>
                            <LevelProgress earned={currentUser.totalEarned} max={30000} cLevel={currentUser.level} level={3}/>
                            <p id="collapse1" className="trp p-2 rounded collapse text-white text-sm px-2 text-justify">
                                Now immersed in his journey, Arin becomes a “Green Apprentice.” With sleeves rolled up and hands dirtied by the work, he learns the mechanics of CNG and EV engines, every bolt and wire teaching him the language of sustainable power. Nights are spent in a high-tech workshop, where he dismantles, repairs, and reassembles with precision. Arin begins to truly understand the inner workings of clean energy machinery, setting a foundation for the revolutionary ideas that are taking root in his mind. He is saddled with the responsibility of implementing this exploration in Africa; he must do this in a new dimension.
                            </p>
                        </div>



                        <div className={`carousel-item ${currentUser.level ===4 ? 'active' : ''}`}>
                            <h4 className="text-white">Urban Change Catalyst</h4>
                            <h6 className="text-white-50"><img src={coinStack} style={{ width: '20px' }} /> 30,000 - 120,000 </h6>
                            <img src={level4} className="w-75" />
                            <div className="text-center text-white-50 text-sm">REWARD <i className="fa text-main fa-fade fa-question-circle" data-bs-toggle="collapse" href="#collapse1"></i></div>
                            <p className={`fw-bold text-md ${currentUser.level<=4 ? 'text-white-50':'text-main'}`}>
                                <i className="fa fa-shield text-light"></i> NAVIGATOR OF CHANGE | 30,000 AZR

                            </p>
                            <LevelProgress earned={currentUser.totalEarned} max={120000} cLevel={currentUser.level} level={4}/>
                            <p id="collapse1" className="trp p-2 rounded collapse text-white text-sm px-2 text-justify">
                                Empowered by his technical knowledge, Arin rises to become an “Eco Navigator.” He studies city blueprints, mapping out routes for eco-friendly transit solutions. Now, he walks the urban landscapes of busy cities and busy streets, his focus on where sustainable stations can most effectively serve the city. With a digital map spread out before him, he imagines a world where every person has access to clean energy solutions. The road becomes his blueprint as he finds the most efficient ways to incorporate CNG and EV stations into the city grid.
                            </p>
                        </div>

                        <div className={`carousel-item ${currentUser.level ===5 ? 'active' : ''}`}>
                            <h4 className="text-white">Sustainable Engineer</h4>
                            <h6 className="text-white-50"><img src={coinStack} style={{ width: '20px' }} /> 120,000 - 750,000 </h6>
                            <img src={level5} className="w-75" />
                            <div className="text-center text-white-50 text-sm">REWARD <i className="fa text-main fa-fade fa-question-circle" data-bs-toggle="collapse" href="#collapse1"></i></div>
                            <p className={`fw-bold text-md ${currentUser.level<=5 ? 'text-white-50':'text-main'}`}>
                                <i className="fa fa-shield text-light"></i> ECO ENGINEER | 120,000 AZR

                            </p>
                            <LevelProgress earned={currentUser.totalEarned} max={750000} cLevel={currentUser.level} level={5}/>
                            <p id="collapse1" className="trp p-2 rounded collapse text-white text-sm px-2 text-justify">
                                Arin’s dedication and skill led him to a futuristic laboratory, where he becomes a “Sustainable Engineer.” Here, alongside leading scientists and engineers, he designs prototypes of the next generation of eco-friendly vehicles. 3D models and holographic blueprints illuminate the lab as he designs efficient engines, testing for longevity and durability. The thrill of creation is palpable, as each innovation feels like a bridge to the future. Arin is no longer just a traveler; he is now a creator, shaping the very future he once dreamed about. In Arin’s voice “The future indeed is pregnant”
                            </p>
                        </div>


                        <div className={`carousel-item ${currentUser.level ===6 ? 'active' : ''}`}>
                            <h4 className="text-white">Grid of Green</h4>
                            <h6 className="text-white-50"><img src={coinStack} style={{ width: '20px' }} /> 750,000 - 6,000,000 </h6>
                            <img src={level6} className="w-75" />
                            <div className="text-center text-white-50 text-sm">REWARD <i className="fa text-main fa-fade fa-question-circle" data-bs-toggle="collapse" href="#collapse1"></i></div>
                            <p className={`fw-bold text-md ${currentUser.level<=6 ? 'text-white-50':'text-main'}`}>
                                <i className="fa fa-shield text-light"></i> STATION STRATEGIST | 1,000,000 AZR
                            </p>
                            <LevelProgress earned={currentUser.totalEarned} max={6000000} cLevel={currentUser.level} level={6}/>
                            <p id="collapse1" className="trp p-2 rounded collapse text-white text-sm px-2 text-justify">
                                As a “Station Strategist,” Arin is responsible for overseeing the placement of CNG and EV stations across entire regions. Armed with advanced mapping software and demographic data, he strategizes ways to make clean energy accessible to all. Every decision he makes considers the needs of people in cities and villages alike, balancing efficiency and accessibility. In this role, Arin feels the weight of responsibility, knowing that his plans will directly affect countless lives. With each station, he brings people closer to a sustainable future.
                            </p>
                        </div>


                        <div className={`carousel-item ${currentUser.level ===7 ? 'active' : ''}`}>
                            <h4 className="text-white">Sustainability Shield</h4>
                            <h6 className="text-white-50"><img src={coinStack} style={{ width: '20px' }} /> 6,000,000 - 60,000,000 </h6>
                            <img src={level7} className="w-75" />
                            <div className="text-center text-white-50 text-sm">REWARD <i className="fa text-main fa-fade fa-question-circle" data-bs-toggle="collapse" href="#collapse1"></i></div>
                            
                            <p className={`fw-bold text-md ${currentUser.level<=7 ? 'text-white-50':'text-main'}`}>
                                <i className="fa fa-shield text-light"></i> SPECIAL GREEN GUARDIAN | 10,000,000 AZR
                            </p>
                            <LevelProgress earned={currentUser.totalEarned} max={60000000} cLevel={currentUser.level} level={7}/>
                            <p id="collapse1" className="trp p-2 rounded collapse text-white text-sm px-2 text-justify">
                                Now a “Guardian of Green,” Arin’s mission evolves into safeguarding the progress he has helped create. He takes on a new role as an advocate, speaking at conferences and leading community workshops on the importance of sustainable technology. His dedication to green energy is symbolized by a shield he metaphorically holds—a representation of his resolve to protect the natural world. Arin inspires others to join him in his cause, fostering a community of eco-guardians committed to preserving the earth’s resources
                            </p>
                        </div>


                        <div className={`carousel-item ${currentUser.level ===8 ? 'active' : ''}`}>
                            <h4 className="text-white">Blueprint of the Future</h4>
                            <h6 className="text-white-50"><img src={coinStack} style={{ width: '20px' }} /> 60,000,000 - 600,000,000 </h6>
                            <img src={level8} className="w-75" />
                            <div className="text-center text-white-50 text-sm">REWARD <i className="fa text-main fa-fade fa-question-circle" data-bs-toggle="collapse" href="#collapse1"></i></div>
                            <p className={`fw-bold text-md ${currentUser.level<=8 ? 'text-white-50':'text-main'}`}>
                                <i className="fa fa-shield text-light"></i> SPECIAL ENERGY INNOVATOR | 80,000,000 AZR
                            </p>
                            <LevelProgress earned={currentUser.totalEarned} max={600000000} cLevel={currentUser.level} level={8}/>
                            <p id="collapse1" className="trp p-2 rounded collapse text-white text-sm px-2 text-justify">
                                As an “Energy Innovator,” Arin is on the cusp of greatness, pushing the boundaries of sustainable technology. He spends his days in a cutting-edge workshop, experimenting with ideas that seem pulled from the pages of science fiction. From developing modular energy solutions to creating electric vehicles that run on renewable energy alone, his workshop is alive with invention. Arin is fueled by the belief that sustainable energy can be powerful enough to replace fossil fuels, and every innovation brings him closer to realizing this goal. Arin is a legend!
                            </p>
                        </div>




                        <div className={`carousel-item ${currentUser.level ===9 ? 'active' : ''}`}>
                            <h4 className="text-white">Regions of Renewal</h4>
                            <h6 className="text-white-50"><img src={coinStack} style={{ width: '20px' }} /> 600,000,000 - 6,000,000,000 </h6>
                            <img src={level9} className="w-75" />
                            <div className="text-center text-white-50 text-sm">REWARD <i className="fa text-main fa-fade fa-question-circle" data-bs-toggle="collapse" href="#collapse1"></i></div>
                            <p className={`fw-bold text-md ${currentUser.level<=9 ? 'text-white-50':'text-main'}`}>
                                <i className="fa fa-shield text-light"></i> VISIONARY | 1,000,000,000 AZR
                            </p>
                            <LevelProgress earned={currentUser.totalEarned} max={6000000000} cLevel={currentUser.level} level={9}/>
                            <p id="collapse1" className="trp p-2 rounded collapse text-white text-sm px-2 text-justify">
                                Arin has become an “Eco Visionary,” orchestrating green projects that span entire African regions. His vision encompasses a network of sustainable cities, each linked by clean energy grids and supported by self-sustaining resources. From his office, Arin oversees a sprawling digital map where he monitors eco-friendly infrastructure spreading across the country. People from all walks of life come to him for guidance, seeking his wisdom on sustainable urban development. As an Eco Visionary, Arin is now the architect of a new, green world.
                            </p>
                        </div>


                        <div className={`carousel-item ${currentUser.level ===10 ? 'active' : ''}`}>
                            <h4 className="text-main">Legacy of Green Leaders</h4>
                            <h6 className="text-white-50"><img src={coinStack} style={{ width: '20px' }} /> 6,000,000,000 - 60,000,000,000 </h6>
                            <img src={level10} className="w-75" />
                            <div className="text-center text-white-50 text-sm">REWARD <i className="fa text-main fa-fade fa-question-circle" data-bs-toggle="collapse" href="#collapse1"></i></div>
                            <p className={`fw-bold text-md ${currentUser.level<=10 ? 'text-white-50':'text-main'}`}>
                                <i className="fa fa-shield text-light"></i> MASTER OF MOBILITY | 25,000,000,000 AZR
                            </p>
                            <LevelProgress earned={currentUser.totalEarned} max={60000000000} cLevel={currentUser.level} level={10}/>
                            <p id="collapse1" className="trp p-2 rounded collapse text-white text-sm px-2 text-justify">
                                At the peak of his journey, Arin stands as the “Master of Mobility.” He has transformed cities, empowered communities, and inspired a movement towards a greener world. In a grand futuristic cityscape, he looks out at a monument symbolizing his legacy. The clean-energy skyline glistens with solar panels, electric roads, and a seamless network of green transit options that Arin has championed. His influence is now immortalized, a legacy built on sustainability and vision. Arin knows that his work will continue to shape the world, long after he’s gone.
                            </p>
                        </div>






                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon shadow" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                        <span className="carousel-control-next-icon shadow" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </div>

        </div >

    )
}