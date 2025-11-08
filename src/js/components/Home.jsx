import React from "react";
//include images into your bundle
import { useEffect } from "react";
import { useState } from "react";


//create your first component
const Home = () => {
    const [luces, setLuces] = useState(null);  // null, 1, 2, o 3

    const encender1 = () => setLuces(1);
    const encender2 = () => setLuces(2);
    const encender3 = () => setLuces(3);

    return (
        <div id="app">
            <div id="trafficTop">
                <div id="container">
                    <div
                        className="a light"
                        onClick={encender1}
                        style={{
                            opacity: luces === 1 ? 1 : 0.3,
                            boxShadow: luces === 1 ? '0 0 30px 10px red' : 'none'
                        }}
                    ></div>

                    <div
                        className="b light"
                        onClick={encender2}
                        style={{
                            opacity: luces === 2 ? 1 : 0.3,
                            boxShadow: luces === 2 ? '0 0 30px 10px yellow' : 'none'
                        }}
                    ></div>

                    <div
                        className="c light"
                        onClick={encender3}
                        style={{
                            opacity: luces === 3 ? 1 : 0.3,
                            boxShadow: luces === 3 ? '0 0 30px 10px green' : 'none'
                        }}
                    ></div>
                </div>
            </div>
        </div>
    );
};

export default Home;