import React from 'react'
import Container from '../components/Container'
import Flex from '../components/Flex'

const Home = () => {
  return (
    <div className='bg-[#0B1120] text-white'>
        <Container>
         <Flex className="justify-between items-center gap-10 py-16">
          <div className="pl-6 md:pl-12">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 test-xs sm:text-sm font-medium">
           <span className="w-2 h-2 rounded-full bg-green-500"></span>
           <span>Available for freelance &amp; full-time roles</span>
           </div> 
           <h1 className="text-5xl font-bold leading-tight mt-4">
            Hi I'm Mohua.<br />
            I build full-stack<br />
            <span className="text-green-500">MERN web apps.</span>
           </h1>
           <p className="text-gray-400 text-sm mt-4 max-w-md leading-relaxed">
             Full-Stack Developer crafting fast,scalable and beautiful products
             with MongoDB,Express.js,React & Node.js-from pixel-perfect
             Ul to secure REST/GraphQL APIs and cloud deployment.
           </p>
           <div className="flex gap-3 mt-6">
            <button className="inline-flex items-center gap-2 bg-green-500 text-black px-5 py-2.5 rounded-md font-semibold text-sm">
               <span>View My Work</span>
               <span>&rarr;</span>
            </button>
            <button className="bg-[#1E293B] px-5 py2.5 rounded-md text-sm">Let's Talk</button>
           </div>
         </div>            
         </Flex>
        </Container>
    </div>
    
  )
}

export default Home