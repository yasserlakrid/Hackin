import React from 'react';
import { useState } from 'react';
import Sing from '@/components/Sing';   
import Log from '@/components/Log'; 

function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    function toggleForm() {
        setIsLogin(!isLogin);
    }

    return ( 
        <>
<div className='Main'>

<div className='Sider'>
 </div>
 <div className='form'>
{isLogin ? <Log /> : <Sing />}
    </div>   

</div>
        </>
     );

}
export default AuthPage;
