import React from 'react'
import ReactPlayer from 'react-player';
import { dummyTrailers } from '../assets/assets';
import BlurCircle from './BlurCircle';
import { PlayCircleIcon } from 'lucide-react';

const TrailerSection = () => {
    const [currentTrailer, setCurrentTrailer] = React.useState(dummyTrailers[0]);
    console.log(currentTrailer.videoUrl);
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>
        <p className='text-lg font-medium text-gray-300 mx-auto'>Trailers</p>
        <div className='relative mt-6' >
            <BlurCircle top='-100px' right='-100px'/>
            {/* <ReactPlayer url={currentTrailer.videoUrl} controls={false} className='mx-auto max-w-full' width="100%" height="100%"/> */}
            <iframe className='mx-auto  aspect-video rounded-2xl'  src="https://www.youtube.com/embed/Qv-NEQJehVU?si=Hu475YhpCZiyMaJW" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
        {/* <div className='group grid grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto'>
            {dummyTrailers.map((trailer)=>{
                <div className="relative group-hover:not-hover:opacity-50 hover:-translate-y-1 transition max-md:h-60 md:max-h-60 cursor-pointer duration-300" key={trailer.image} onClick={() => setCurrentTrailer(trailer)}>
                    <img src={trailer.image} alt="trailer" className='rounded-lg w-full h-full object-cover brightness-75'/>
                    <PlayCircleIcon strokeWidth={1.6} className='absolute top-1/2 left-1/2 w-2 md:w-8 h-5 transform-translate-x-1/2 -translate-y-1/2 ' onClick={() => setCurrentTrailer(trailer)}/>
                </div>
            })}
        </div> */}
    </div>
  )
}

export default TrailerSection

