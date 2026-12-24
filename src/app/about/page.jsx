import AboutOverviewSection from '@/component/About/AboutOverview';
import MissionVisionSection from '@/component/About/MissionVision';
import RoleBreakdownSection from '@/component/About/RoleBreakdown';
import React from 'react';

const AboutPage = () => {
    return (
        <div>
            <AboutOverviewSection/>
            <MissionVisionSection/>
            <RoleBreakdownSection/>
        </div>
    );
};

export default AboutPage;