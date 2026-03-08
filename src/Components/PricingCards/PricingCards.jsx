import React, { use } from 'react';
import PriceOption from '../PriceOption/PriceOption';


const PricingCards = ({ pricingCardData }) => {
    const pricingCard = use(pricingCardData);
    // console.log(pricingCard)
    return (
        <div className='px-10 grid grid-cols-3 gap-10 mt-20 p-4 '>
            {
                pricingCard.map(pricing => <PriceOption
                    key={pricing.id}
                    pricing={pricing}
                ></PriceOption>)
            }
        </div>
    );
};

export default PricingCards;