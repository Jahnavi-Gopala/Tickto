import React from 'react'
import assets from '../assets/title.png'
import { ArrowRight, Calendar1Icon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {
    const navigate = useNavigate();
  return (
    <div className='flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36  bg-cover bg-center h-screen bg-[url("/bg.jpg")]'>
        {/* <img src="/background.jpg"
        alt="Movie Poster" 
        className="absolute inset-0 w-full h-full object-cover z-0"/> */}
        <img src={assets} alt="Title" className='max-h-40 lg:h-40 mt-20' />
        {/* <div className="absolute top-50 inset-0 bg-black/60 z-10"></div> */}
        <div className="relative z-20 flex flex-col gap-4">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight  max-w-2xl">
            <span>Hari Hara <br /> VeeraMallu</span>
       
    </h1>
        <div className="flex flex-wrap gap-4 text-lg text-slate-300 ">
            <span>Action | Adventure | Drama</span>
            <div className='flex items-center gap-1'>
                <Calendar1Icon className='w-4.5 h-4.5'/>
                2025
            </div>
            <div className='flex items-center gap-1'>
                <Calendar1Icon className='w-4.5 h-4.5'/>
                2h 30m
            </div>
        </div>
        <p className='max-w-md text-gray-300'>The first Indian to orchestrate a revolt against the Mughal empire. The early life of Veera Mallu and the mission he chooses to raise revolution against the ghastly actions of the army generals in the Mughal empire.</p>
        <button onClick={() => navigate('/movies')} className='flex items-center gap-1 px-5 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer w-40 '>
            Explore Movies
            <ArrowRight className='w-5 h-5'/>
        </button>
        </div>
    </div>
  )
//   return (
//     <div className='flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-56 bg-[url("/background.jpg")]'>
//         <img src={assets} alt="Title" className='max-h-11 lg:h-11 mt-20' />
//         <h1 className='text-5xl md:text-[70px] md:leading-18 font-semibold max-w-110'>Hari Hara <br /> VeeraMallu</h1>
//         <div className='flex items-center gap-4 text-gray-300'>
//             <span>Action | Adventure | Drama</span>
//             <div className='flex items-center gap-1'>
//                 <Calendar1Icon className='w-4.5 h-4.5'/>
//                 2025
//             </div>
//             <div className='flex items-center gap-1'>
//                 <Calendar1Icon className='w-4.5 h-4.5'/>
//                 2h 30m
//             </div>
//         </div>
//         <p className='max-w-md text-gray-300'>The first Indian to orchestrate a revolt against the Mughal empire. The early life of Veera Mallu and the mission he chooses to raise revolution against the ghastly actions of the army generals in the Mughal empire.</p>
//         <button onClick={() => navigate('/movies')} className='flex items-center gap-1 px-6 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>
//             Explore Movies
//             <ArrowRight className='w-5 h-5'/>
//         </button>
//     </div>
//   )
}

export default HeroSection