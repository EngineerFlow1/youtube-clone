import React from 'react';

const contents = [
    {
        title: 'This is a song',
        image: '/video_1.png',
        channelImage: '/subscribe_1.png',
        channelName: 'coke studio'
    },
    {
        title: 'infinix note 12: 18K Price',
        image: '/video_2.png',
        channelImage: '/subscribe_2.png',
        channelName: 'ATC'
    },
    {
        title: 'My first UX Design case study - This got me my first job.',
        image: '/video_3.png',
        channelImage: '/subscribe_3.png',
        channelName: 'Uganda'
    },
    {
        title: 'This is a song',
        image: '/video_4.png',
        channelImage: '/subscribe_4.png',
        channelName: 'song'
    },
    {
        title: 'This is a song',
        image: '/video_5.png',
        channelImage: '/subscribe_5.png',
        channelName: 'MIzko'
    },
    {
        title: 'Google Engineer',
        image: '/video_11.png',
        channelImage: '/subscribe_5.png',
        channelName: 'Google Engineer'
    },
    {
        title: 'Nadir on tha Go youtube channel',
        image: '/video_7.png',
        channelImage: '/subscribe_1.png',
        channelName: 'Nadir on the go'
    },
    {
        title: 'This is a song',
        image: '/video_5.png',
        channelImage: '/subscribe_1.png',
        channelName: 'song'
    },
    {
        title: 'This is a song',
        image: '/video_6.png',
        channelImage: '/subscribe_2.png',
        channelName: 'MIzko'
    },
    {
        title: 'Google Engineer',
        image: '/video_7.png',
        channelImage: '/subscribe_3.png',
        channelName: 'Google Engineer'
    },
    {
        title: 'Nadir on tha Go youtube channel',
        image: '/video_8.png',
        channelImage: '/subscribe_1.png',
        channelName: 'Nadir on the go'
    },
    {
        title: 'Nadir on tha Go youtube channel',
        image: '/video_9.png',
        channelImage: '/subscribe_3.png',
        channelName: 'Nadir on the go'
    },
    {
        title: 'Hello I am Life On The Code | Web Dev & Programming',
        image: '/video_10.png',
        channelImage: '/subscribe_4.png',
        channelName: 'Life On The Code | Web Dev & Programming'
    },
    {
        title: 'Nadir on tha Go youtube channel',
        image: '/video_12.png',
        channelImage: '/subscribe_5.png',
        channelName: 'Life On The Code | Web Dev & Programming'
    },

    {
        title: 'This is a song',
        image: '/video_1.png',
        channelImage: '/subscribe_1.png',
        channelName: 'coke studio'
    },
    {
        title: 'infinix note 12: 18K Price',
        image: '/video_2.png',
        channelImage: '/subscribe_2.png',
        channelName: 'ATC'
    },
    {
        title: 'My first UX Design case study - This got me my first job.',
        image: '/video_3.png',
        channelImage: '/subscribe_3.png',
        channelName: 'Uganda'
    },
    {
        title: 'This is a song',
        image: '/video_4.png',
        channelImage: '/subscribe_4.png',
        channelName: 'song'
    },
    {
        title: 'This is a song',
        image: '/video_5.png',
        channelImage: '/subscribe_5.png',
        channelName: 'MIzko'
    },
    {
        title: 'Google Engineer',
        image: '/video_11.png',
        channelImage: '/subscribe_5.png',
        channelName: 'Google Engineer'
    },
    {
        title: 'Nadir on tha Go youtube channel',
        image: '/video_7.png',
        channelImage: '/subscribe_1.png',
        channelName: 'Nadir on the go'
    },
    {
        title: 'This is a song',
        image: '/video_5.png',
        channelImage: '/subscribe_1.png',
        channelName: 'song'
    },
    {
        title: 'This is a song',
        image: '/video_6.png',
        channelImage: '/subscribe_2.png',
        channelName: 'MIzko'
    },
    {
        title: 'Google Engineer',
        image: '/video_7.png',
        channelImage: '/subscribe_3.png',
        channelName: 'Google Engineer'
    },
    {
        title: 'Nadir on tha Go youtube channel',
        image: '/video_8.png',
        channelImage: '/subscribe_1.png',
        channelName: 'Nadir on the go'
    },
    {
        title: 'Nadir on tha Go youtube channel',
        image: '/video_9.png',
        channelImage: '/subscribe_3.png',
        channelName: 'Nadir on the go'
    },
    {
        title: 'Hello I am Life On The Code | Web Dev & Programming',
        image: '/video_10.png',
        channelImage: '/subscribe_4.png',
        channelName: 'Life On The Code | Web Dev & Programming'
    },
    {
        title: 'Nadir on tha Go youtube channel',
        image: '/video_12.png',
        channelImage: '/subscribe_5.png',
        channelName: 'Life On The Code | Web Dev & Programming'
    },
]

const Content = () => {
    return (
        <div>
            <div className="grid md:grid-cols-4 gap-8 grid-cols-1">
                {
                    contents?.map((item, index) => (
                        <div key={index} className='flex flex-col gap-4'>
                            <img className='w-full max-h-[200px] h-full object-cover' src={item?.image} alt={item?.title} />
                            <div className="flex items-center gap-4">
                                <img className='w-[45px] h-[45px] rounded-full border-2 border-white object-cover' src={item?.channelImage} alt={item?.channelName} />
                                <div className="flex flex-col gap-2 5">

                                    <h3 className='text-lg text-white font-roboto capitalize font-medium'>{item?.title}</h3>
                                    <h4 className='text-base text-[#aaaaaa] font-roboto capitalize'>{item?.channelName}</h4>
                                    <span className='text-base text-[#aaaaaa] font-roboto capitalize'>1.7M views</span>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default Content;