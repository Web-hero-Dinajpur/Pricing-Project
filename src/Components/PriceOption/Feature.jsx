import React from 'react';
import { GiCheckMark } from 'react-icons/gi';

const Feature = ({feature}) => {
    
    return (
        <div>
            <ul className='flex gap-2 mt-2'>
                <GiCheckMark />
                {feature}
            </ul>
        </div>
    );
};

export default Feature;