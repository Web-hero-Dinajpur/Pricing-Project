import React from 'react';
import Feature from './Feature';

const PriceOption = ({ pricing }) => {
    const { name, price, currency, description, features } = pricing;
    // console.log(pricing)
    return (
        <div className=' bg-amber-100 p-12 rounded-2xl'>
            <div className='font-bold text-center mb-4'>
                <h3 className='text-5xl'>{name}</h3>
                <h3 className='text-3xl mt-4'>{currency} .{price}</h3>
            </div>
            <p>{description}</p>
            {
                features.map((feature, index) => <Feature key={index} feature={feature}></Feature>)
            }
        </div>
    );
};

export default PriceOption;