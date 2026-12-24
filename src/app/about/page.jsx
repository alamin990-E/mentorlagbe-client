import AboutCtaSection from '@/component/About/AboutCTA';
import AboutOverviewSection from '@/component/About/AboutOverview';
import FaqSection from '@/component/About/Faq';
import MissionVisionSection from '@/component/About/MissionVision';
import RoleBreakdownSection from '@/component/About/RoleBreakdown';
import React from 'react';

const AboutPage = () => {
    return (
        <div>
            <AboutOverviewSection/>
            <MissionVisionSection/>
            <RoleBreakdownSection/>
            <FaqSection/>
            <AboutCtaSection/>
        </div>
    );
};

export default AboutPage;