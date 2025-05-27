import React from 'react';
import bannerpic1 from '../../assets/images/banner1.jpg'
import bannerpic2 from '../../assets/images/banner2.jpg'
import bannerpic3 from '../../assets/images/banner3.jpg'
import bannerpic4 from '../../assets/images/banner4.jpg'

const Carousel = () => {
    return (
        <>
            <div className="carousel w-full">
                <div id="item1" className="carousel-item relative w-full">
                    <img
                        src={bannerpic1}
                        className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover" />
                </div>
                <div id="item2" className="carousel-item w-full">
                    <img
                        src={bannerpic2}
                        className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover" />
                </div>
                <div id="item3" className="carousel-item w-full">
                    <img
                        src={bannerpic3}
                        className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover" />
                </div>
                <div id="item4" className="carousel-item w-full">
                    <img
                        src={bannerpic4}
                        className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover" />
                </div>
            </div>
            <div className="flex w-full justify-center gap-2 py-2">
                <a href="#item1" className="btn btn-xs">1</a>
                <a href="#item2" className="btn btn-xs">2</a>
                <a href="#item3" className="btn btn-xs">3</a>
                <a href="#item4" className="btn btn-xs">4</a>
            </div>
        </>
    );
};

export default Carousel;