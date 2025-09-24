import React, { useState} from 'react'
import { Form, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../Navbar'

const Homepage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!isValidEmail(email)) {
      setError("Please Enter a valid email!");
      return;
    }

    try{
      await axios.post('http://localhost:3001/api/subscribers', { name, email });
      navigate('/thanks', {state: {name: name}});
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <>
    <Navbar />
    <div className="container">
        <div className=' items-center'>
          <div className='absolute top-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle,_yellow,_transparent)] blur-[400px] z-0 pointer-events-none'></div>
          <div className='absolute bottom-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle,_yellow,_transparent)] blur-[400px] z-0 pointer-events-none'></div>
          <div className='md:w-[478px]'>
          <h1 className="text-white mt-10 font-bold text-lg md:text-2xl">Coming Soon!</h1>
          <p className="text-3xl md:text-6xl font-bold tracking-tighter
        text-white">
          Our Brand New Website <br /> Is On The Way
          </p>
          
        <p className='text-[#FFFB00] text-sm md:text-lg mt-3 mb-3'>Subscribe to be amongst the first users</p>
      <div>
      <form onSubmit={handleSubmit}>
      <input type="text" 
      placeholder='Name'
      value={name}
      onChange={e => setName(e.target.value)}
      required
      className='md:w-[300px] w-[250px] focus:outline-none text-black border-0 bg-white p-2 mt-1 rounded-lg md:h-[50px]'/><br></br>
      <input type="email" 
      placeholder='Enter your email here'
      value={email}
      onChange={e => setEmail(e.target.value)}
      required
      className='md:w-[300px] w-[250px] focus:outline-none text-black border-0 bg-white p-2 mt-1.5 rounded-lg md:h-[50px]'/><br></br>
      {error && <p className='text-red-500'>{error}</p>}
      <button type='submit'
      className='mt-2 px-8 py-3 rounded-3xl border-0 bg-[#FFFB00]'>Submit</button>
    </form>
    </div>
    </div>
    </div>
    </div>
    </>
  )
}

export default Homepage
