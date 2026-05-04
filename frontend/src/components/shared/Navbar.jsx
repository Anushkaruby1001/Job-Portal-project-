import React from 'react'
// import { Link } from 'react-router-dom'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage } from '../ui/avatar'
import { LogOut, User2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import store from '@/redux/store'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import axios from 'axios'
import toast from 'react-hot-toast'

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate('/');
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);

        }
    }
    return (
        <div className='bg-white'>
            <div className="flex items-center justify-between mx-auto max-w-6xl h-11 px-4 py-0">

                <div>
                    <h1
                        onClick={() => {
                            navigate("/"); // navigate to homepage
                            setTimeout(() => {
                                const hero = document.getElementById("hero-section");
                                if (hero) hero.scrollIntoView({ behavior: "smooth" });
                            }, 300); // slight delay to ensure the homepage has rendered
                        }}
                        className="text-2xl font-bold cursor-pointer hover:text-[#f83002] transition-colors"
                    >
                        Job<span className="text-[#f83002]">Portal</span>
                    </h1>

                </div>
                <div className='flex items-center gap-12'>
                    <ul className='flex font-medium items-center gap-5'>
                        {
                            user && user.role === 'Recruiter' ? (
                                <>
                                    <li><Link to='/admin/companies'>Companies</Link></li>
                                    <li><Link to='/admin/jobs'>Jobs</Link></li>
                                </>
                            ) : (
                                <>
                                    <li><Link to='/'>Home</Link></li>
                                    <li><Link to='/jobs'>Jobs</Link></li>
                                    <li><Link to='/browse'>Browse</Link></li>
                                    {user && <li><Link to='/saved-jobs'>Saved Jobs</Link></li>} {/* only shows if logged in */}
                                </>
                            )
                        }
                    </ul>
                    {
                        !user ? (
                            <div className='flex items-center gap-3 border rounded-lg px-4 py-2 shadow-sm'>
                                <Link to="/login"><Button variant="outline" className='text-sm text-gray-700 hover:text-[#f83002]'>Login</Button></Link>
                                <div className='w-px h-5 bg-gray-300'></div>
                                <Link to="/signup"><Button className='bg-[#9c6eeb] hover:bg-[#402279] text-white text-sm px-4 py-1 rounded-md'>Signup</Button></Link>
                            </div>
                        ) : (<Popover >
                            <PopoverTrigger asChild>
                                <Avatar className='cursor-pointer'>
                                    <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />

                                </Avatar>
                            </PopoverTrigger>
                            <PopoverContent className='w-80'>
                                <div>
                                    <Avatar className='cursor-pointer'>
                                        <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />

                                    </Avatar>
                                    <div>
                                        <h4 className='font-medium'>{user?.fullname}</h4>
                                        <p className='text-sm text-muted-foreground'>{user?.profile?.bio}</p>
                                    </div>
                                </div>
                                <div className='flex flex-col my-2 text-gray-600'>
                                    {
                                        user && user.role === 'Student' && (
                                            <div className='flex w-fit items-center gap-2 cursor-pointer'>
                                                <User2 />
                                                <button variant="link"><Link to='/Profile'>View Profile</Link></button>
                                            </div>
                                        )
                                    }
                                    <div className='flex w-fit items-center gap-2 cursor-pointer'>
                                        <LogOut />
                                        <button onClick={logoutHandler} variant="link">Log Out</button>
                                    </div>
                                </div>

                            </PopoverContent>
                        </Popover>

                        )
                    }
                    {/* <Popover >
                        <PopoverTrigger asChild>
                            <Avatar className='cursor-pointer'>
                                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />

                            </Avatar>
                        </PopoverTrigger>
                        <PopoverContent className='w-80'>
                            <div>
                                <Avatar className='cursor-pointer'>
                                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />

                                </Avatar>
                                <div>
                                    <h4 className='font-medium'>Anushka</h4>
                                    <p className='text-sm text-muted-foreground'>Lorem ipsum dolor sit amet.</p>
                                </div>
                            </div>
                            <div className='flex flex-col my-2 text-gray-600'>
                                <div className='flex w-fit items-center gap-2 cursor-pointer'>
                                    <User2 />
                                    <button variant="link">View Profile</button>
                                </div>
                                <div className='flex w-fit items-center gap-2 cursor-pointer'>
                                    <LogOut />
                                    <button variant="link">Log Out</button>
                                </div>
                            </div>

                        </PopoverContent>
                    </Popover> */}
                </div>
            </div>
        </div >
    )
}

export default Navbar