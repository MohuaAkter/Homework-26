import React from 'react'
import Flex from '../components/Flex';
import Container from '../components/Container';
import Image from '../components/Image';

const Header = () => {
  return (
    <div className='py-5 bg-[#243049]'>
      <Container>
      <Flex className={'justify-between item-center'}>
        <div className="pl-6 md:pl-12">
          <h1 className='text-white text-xl font-bold font-mono'>
            <span className='text-green-500'>&lt;</span>mohua<span className='text-green-500'> /&gt;</span>
          </h1>
        </div>
        <div className="">
          <ul className='flex gap-8 text-white text-sm'>
            <li>Home</li>
            <li>About</li>
            <li>Skills</li>
            <li>Projects</li>
            <li>Experience</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="">
          <button className='bg-[#1E293B] text-white px-4 py-2 rounded-md text-sm'>Download CV</button>
        </div>
      </Flex>
      </Container>
    </div>
  )
};

export default Header