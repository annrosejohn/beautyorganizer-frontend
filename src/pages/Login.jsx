import { Box, Paper } from '@mui/material';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllUsersAPI } from '../services/apiServices'
import video from '../assets/video.mp4'


export default function Login() {


    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    console.log(email, password);
    const navigate = useNavigate()
    const Login = async () => {
        const userDetails = {
            email,
            password
        }
        if (email == "" || password == "") {
            alert("please fill the form")
            return
        }
        const users = await getAllUsersAPI()
        const user = users.data.find(user => user.email === email)
        if (!user) {
            alert("User not found. Please register first.")
            return

        }

        if (user.password === password) {
            alert("Login successful")
            navigate(`/dashboard/${user.id}`)
        }
        else {
            alert("Incorrect password")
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
                            <h1 className="text-3xl font-serif text-center text-[#1E1A18] ">Login </h1>
                            <p className="text-sm text-center text-[#6E655F] mb-4">
                                Welcome back! Your beauty essentials are just a step away.
                            </p>

                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email</label>
                            <input className="w-full p-3 border border-[#E6DDD3] rounded-md outline-none focus:border-[#C68F98]" onChange={e => setEmail(e.target.value)} type="text" placeholder='email' />

                            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 ">Password</label>
                            <input className="w-full p-3 border border-[#E6DDD3] rounded-md outline-none focus:border-[#C68F98]" onChange={e => setPassword(e.target.value)} type="password" placeholder='password' />

                            <button onClick={Login} className="w-full bg-[#1E1A18] text-white py-3 rounded-md font-medium hover:bg-[#403832] transition duration-300">Login</button>
                            <p className="text-sm text-center text-[#6E655F]">
                                Don't have an account?
                                <span
                                    onClick={() => navigate('/register')}
                                    className="text-[#1E1A18] font-semibold cursor-pointer hover:underline"
                                >
                                    Register
                                </span>
                            </p>
                        </div>
                    </div>

                </Paper>
            </div>


        </>

    )
}
