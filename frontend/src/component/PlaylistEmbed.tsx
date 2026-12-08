import React from 'react';
import { useParams } from 'react-router-dom';
import { DEMO_MODE } from '../config';
import DemoCollection from '../demo/DemoCollection';



const PlaylistEmbed: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    if (DEMO_MODE) return <DemoCollection kind="playlist" />;

    return (
        <div className="container mt-4">
            <h1 className="mb-4">Enjoy Yourself</h1>
            <div className="embed-responsive embed-responsive-16by9">
                <iframe
                    className="embed-responsive-item"
                    src={`https://open.spotify.com/embed/playlist/${id}`}
                    width="800"
                    height="800"
                    frameBorder="0"
                    allowFullScreen
                    title="Playlist"
                ></iframe>
            </div>
        </div>
    );
};

export default PlaylistEmbed;
