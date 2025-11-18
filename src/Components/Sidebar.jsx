import React from 'react';
import { BiLike } from 'react-icons/bi';
import { IoIosArrowDown, IoMdHome } from 'react-icons/io';
import { MdOutlineExplore, MdOutlineSubscriptions, MdOutlineVideoLibrary, MdOutlineWatchLater, MdVideoLibrary } from 'react-icons/md';
import { RiHistoryFill } from 'react-icons/ri';
import { SiYoutubeshorts } from 'react-icons/si';

const MenuItem = ({ icon, text }) => {
    return <div className={`flex items-center w-full gap-4 ${text === 'Home' && 'bg-[#383838] py-1.5'} pl-8 pr-10 `}>
        <button className='cursor-pointer text-white'>{icon}</button>
        <h4 className='text-lg text-white font-roboto capitalize font-semibold'>{text}</h4>
    </div>
}

const Subscriptions = ({ image, channel }) => {
    return <div className={`flex items-center w-full gap-4  pl-8 pr-10 `}>
        <button className='cursor-pointer text-white'>
            <img className='w-[30px] h-[30px] rounded-full object-cover' src={image} alt={channel} />
        </button>
        <h4 className='text-lg text-white font-roboto capitalize font-semibold'>{channel}</h4>
    </div>
}

const Sidebar = () => {
    return (
        <div className={`sticky top-[50px] left-0`}>
            <div className='max-w-[250px] w-full h-screen bg-[#212121]  py-10 border-r-2 border-[#383838] border-t'>

                {/* navigation bar  */}
                <div className='flex flex-col gap-6 mb-8'>
                    <MenuItem text={'Home'} icon={<IoMdHome size={'1.5rem'} />} />
                    <MenuItem text={'Explores'} icon={<MdOutlineExplore size={'1.5rem'} />} />
                    <MenuItem text={'Shorts'} icon={<SiYoutubeshorts size={'1.5rem'} />} />
                    <MenuItem text={'Subscriptions'} icon={<MdOutlineSubscriptions size={'1.5rem'} />} />
                </div>

                {/* separate  */}
                <div className='w-full border-t-2 border-[#383838] mb-8'></div>

                {/* library  */}
                <div className='flex flex-col gap-6 mb-8'>
                    <MenuItem text={'Library'} icon={<MdOutlineVideoLibrary size={'1.5rem'} />} />
                    <MenuItem text={'History'} icon={<RiHistoryFill size={'1.5rem'} />} />
                    <MenuItem text={'Yours Videos'} icon={<MdVideoLibrary size={'1.5rem'} />} />
                    <MenuItem text={'Watch later'} icon={<MdOutlineWatchLater size={'1.5rem'} />} />
                    <MenuItem text={'Liked Videos'} icon={<BiLike size={'1.5rem'} />} />
                    <MenuItem text={'show more'} icon={<IoIosArrowDown size={'1.5rem'} />} />

                </div>
                {/* separate  */}
                <div className='w-full border-t-2 border-[#383838] mb-8'></div>

                <div className="flex flex-col gap-6 mb-8">
                    <Subscriptions channel={'Figma'} image={'/subscribe_3.png'} />
                    <Subscriptions channel={'nadir on the go'} image={'/subscribe_1.png'} />
                    <Subscriptions channel={'coke studio bangla'} image={'/subscribe_2.png'} />
                    <Subscriptions channel={'ATC Android'} image={'/subscribe_4.png'} />
                    <Subscriptions channel={'Alux.com'} image={'/subscribe_5.png'} />
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
