import React, { useEffect, useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

import './Railings.scss';

const Railings = () => {
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [isReadMoreOpen, setIsReadMoreOpen] = useState(false);
    const [images, setImages] = useState ([]);

    useEffect(() => {
        const importImages = async () => {
            const imagePaths = [
                import()
        ];
        const loadedImages = await Promise.all(imagePaths);

        setImages(loadedImages.map(image => ({ src: image.default })));
        };
        importImages();
    }, []);

    const toggleText = () => {
        setIsReadMoreOpen(!isReadMoreOpen);
    };

    return (
        <>
        <div className='railings-main'>
            <img src={RailingsImg} alt="railings-img" className='railings-image' />
            <div className='railings-text'>
                <h1>Scarred Steel</h1>
                <h2>Metal Works Guernsey</h2>
            </div>
            <div className='button-container'>
                <button className="custom-button"><a href="tel:07781162102">Call Us</a></button>
                <button className="custom-button"><a href="mailto:scarredsteelguernsey@gmail.com">Email Us</a></button>    
            </div>
        </div>
        </>
    );
};

export default Railings;