'use client';

import {FcGoogle} from 'react-icons/fc'
import {FaGithub} from 'react-icons/fa'
import { Button } from '../ui/button';

export const Social = ()=>{

    const handleGoogleLogin = ()=>{
        window.location.href = `http://localhost:3009/auth/google/login`
    }

    return (<div className="flex items-center w-full gap-x-2">
        <Button size="lg" className='flex-1' variant="outline" onClick={handleGoogleLogin}>
            <FcGoogle className='h-5 w-5'/>
        </Button>
        <Button size="lg" className='flex-1' variant="outline" onClick={()=>{}}>
            <FaGithub className='h-5 w-5'/> 
        </Button>
    </div>)

}