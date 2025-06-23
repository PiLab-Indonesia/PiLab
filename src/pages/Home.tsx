import React from 'react';
import Hero from '../components/Home/Hero';
import FeaturedProjects from '../components/Home/FeaturedProjects';
import CommunityStats from '../components/Home/CommunityStats';
import LatestNews from '../components/Home/LatestNews';

const Home = () => {
  return (
    <div>
      <Hero />
      <CommunityStats />
      <FeaturedProjects />
      <LatestNews />
    </div>
  );
};

export default Home;