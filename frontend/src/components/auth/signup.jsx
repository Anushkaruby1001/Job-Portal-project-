import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { RadioGroup } from '../ui/radio-group';
import { Button } from '../ui/button';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { USER_API_END_POINT } from '../../utils/constant';
import { Loader2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setUser } from '@/redux/authSlice';



const SignUp = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: ""
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector(store => store.auth);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!input.role) {
      toast.error("Please select your role.");
      return;
    }

    console.log("submitted!");
    console.log("Form Data being sent:", input);

    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);
    if (input.file) {
      formData.append("file", input.file);
    };
    console.log("🚀 Final FormData:");
    for (let [key, value] of formData.entries()) {
      console.log(`${key}:`, value);
    }


    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        },
        withCredentials: true,
      });

      console.log("✅ Signup response:", res.data);

      if (res.data.success) {
        toast.success(res.data.message);

        // 👇 This is the missing part
        dispatch(setUser(res.data.user));

        // Navigate to dashboard or login (you choose)
        console.log("🎯 Navigating now...");
        navigate("/jobs");

      }

    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
      console.error("Signup Error:", error);

    } finally {
      dispatch(setLoading(false));
    }
  };
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, []);


  return (
    <div>
      <Navbar />
      <div className='flex items-center justify-center max-w-7xl mx-auto'>
        <form onSubmit={submitHandler} className='w-1/2 border border-gray-200 rounded-md p-4 my-10'>
          <h1 className='font-bold text-xl mb-5'>Sign Up</h1>

          <div className='my-2'>
            <Label>Full Name</Label>
            <Input type="text" name="fullname" value={input.fullname} placeholder="Your Name" onChange={changeEventHandler} />
          </div>

          <div className='my-2'>
            <Label>Email</Label>
            <Input type="email" name="email" value={input.email} onChange={changeEventHandler} placeholder="yourname@gmail.com" />
          </div>

          <div className='my-2'>
            <Label>Phone Number</Label>
            <Input type="text" name="phoneNumber" value={input.phoneNumber} onChange={changeEventHandler} placeholder="0000000000" />
          </div>

          <div className='my-2'>
            <Label>Password</Label>
            <Input type="password" name="password" value={input.password} onChange={changeEventHandler} placeholder="Strong Password" />
          </div>

          <div className='flex items-center justify-between'>
            <RadioGroup className="flex items-center gap-4 my-4">
              <div className="flex items-center gap-3">
                <Input type="radio" name="role" value="Student" checked={input.role === "Student"} onChange={changeEventHandler} />
                <Label>Student</Label>
              </div>
              <div className="flex items-center gap-3">
                <Input type="radio" name="role" value="Recruiter" checked={input.role === "Recruiter"} onChange={changeEventHandler} />
                <Label>Recruiter</Label>
              </div>
            </RadioGroup>

            <div className='flex items-center gap-2'>
              <Label>Profile</Label>
              <Input type="file" accept="image/*" onChange={changeFileHandler} />
            </div>
          </div>

          {
            loading ? <Button className='w-full my-4'><Loader2 className='mr-2 h-4 w-4 animate-spin' />Please Wait</Button> : <Button type="submit" className='w-full m-4'>Sign Up</Button>
          }
          <span className='text-sm'>Already have an account? <Link to="/login" className='text-blue-600'>Login</Link></span>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
