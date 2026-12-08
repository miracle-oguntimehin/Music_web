import React, { useEffect, useState } from 'react';
import { DEMO_MODE } from '../config';
import DemoPlayer from '../demo/DemoPlayer';
import { currentTrack, NOW_PLAYING_EVENT, stopTrack } from '../playback';



const EmbeddedTrack: React.FC = () => {
    const [src, setSrc] = useState(currentTrack());

    useEffect(() => {
        const update = () => setSrc(currentTrack());
        window.addEventListener(NOW_PLAYING_EVENT, update);
        return () => window.removeEventListener(NOW_PLAYING_EVENT, update);
    }, []);

    if (!src) return null;

    if (DEMO_MODE) return <DemoPlayer trackId={src} onClose={stopTrack} />;

    return (
        <div className='track-player'>
            <button className='x' title='close the player' type='button' onClick={stopTrack}> X </button>

            <iframe
                title='Now playing'
                src={`https://open.spotify.com/embed/track/${src}?utm_source=generator?autoplay=true`}
                width='100%'
                height='100'
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                style={{ borderRadius: '12px' }}
            ></iframe>
        </div>

    );
};


export default EmbeddedTrack;
