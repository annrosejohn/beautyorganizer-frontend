import { Box, Paper } from '@mui/material'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllUsersAPI, registerUserAPI } from '../services/apiServices'
import video from '../assets/video.mp4'

export default function Register() {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    console.log(name, email, password);
    const navigate = useNavigate()
    const register = async () => {
        const userDetails = {
            name,
            email,
            password
        }
        if (name == "" || email == "" || password == "") {
            alert("please fill the form")
            return
        }
        const users = await getAllUsersAPI()
        if (users.data.some(user => user.email === email)) {
            alert("User already exist")
        }
        else {
            await registerUserAPI(userDetails)
            alert("Register successful")
            navigate('/login')
        }
    }




    return (
        <>
            <div className="flex h-screen bg-[#FAF7F2] justify-center items-center p-8 overflow-hidden">
                <Paper elevation={0} sx={{ width: '100%', maxWidth: '1150px', height: '620px', display: 'flex', border: '1px solid #E6DDD3', borderRadius: 3, overflow: 'hidden', backgroundColor: '#FAF7F2' }}>

                    <div className="w-1/2 h-full bg-[#F3E8E5]">
                        <video src={video} autoPlay muted loop playsInline className="w-full h-full object-cover"></video>
                    </div>

                    <div className="w-1/2 flex justify-center items-center p-10">
                        <div className="w-full max-w-md flex flex-col gap-3">
                            <h1 className="text-3xl font-serif text-center text-[#1E1A18] ">Register </h1>
                            <p className="text-sm text-center text-[#6E655F] mb-4">
                                Your personal beauty space starts here.
                            </p>
                            <label htmlFor="username" className="block text-sm font-semibold text-gray-700">Username</label>
                            <input className="w-full p-3 border border-[#E6DDD3] rounded-md outline-none focus:border-[#C68F98]" onChange={e => setName(e.target.value)} type="text" placeholder='Enter username' />
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email</label>
                            <input className="w-full p-3 border border-[#E6DDD3] rounded-md outline-none focus:border-[#C68F98]" onChange={e => setEmail(e.target.value)} type="text" placeholder='Enter email' />
                            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 ">Password</label>
                            <input className="w-full p-3 border border-[#E6DDD3] rounded-md outline-none focus:border-[#C68F98]" onChange={e => setPassword(e.target.value)} type="password" placeholder='password' />
                            <button onClick={register} className="w-full bg-[#1E1A18] text-white py-3 rounded-md font-medium hover:bg-[#403832] transition duration-300">Register</button>
                            <p className="text-sm text-center text-[#6E655F]">
                                Already have an account?
                                <span
                                    onClick={() => navigate('/login')}
                                    className="text-[#1E1A18] font-semibold cursor-pointer hover:underline"
                                >
                                    Login
                                </span>
                            </p>
                        </div>
                    </div>

                </Paper>
            </div>

        </>
    )
}
