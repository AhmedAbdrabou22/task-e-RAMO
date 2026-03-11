import React from 'react';
import Image from 'next/image';
import '../../../styles/works.css';

const steps = [
    {
        number: 1,
        title: 'Book, Reach or Call',
        image: '/assets/card1.jpg',
        description:
            'Lorem Ipsum is simply dummy text of the printing and typesetting industry',
    },
    {
        number: 2,
        title: 'View Location Info',
        image: '/assets/card2.jpg',
        description:
            'Lorem Ipsum is simply dummy text of the printing and typesetting industry',
    },
    {
        number: 3,
        title: 'Search Locations',
        image: '/assets/card3.jpg',
        description:
            'Lorem Ipsum is simply dummy text of the printing and typesetting industry',
    },
];

const HowItWorks = () => {
    return (
        <section className="how-it-works">


            <div className="how-header">
                <h2>How It Works</h2>
                <p>Coworking & Flexible Office Marketplace | Search & Book Today</p>
            </div>


            <div className="how-steps-grid">
                {steps.map((step) => (
                    <div key={step.number} className="how-step">


                        <div className="how-step-header">
                            <span className="how-step-number">{step.number}</span>
                            <h3 className="how-step-title">{step.title}</h3>
                        </div>


                        <div className="how-step-img">
                            <Image
                                src={step.image}
                                alt={step.title}
                                width={400}
                                height={300}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>

                        <p className="how-step-desc">{step.description}</p>

                    </div>
                ))}
            </div>

        </section>
    );
};

export default HowItWorks;