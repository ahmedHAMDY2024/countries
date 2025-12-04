import { useState } from 'react';

import '../style/NAV.css';
import { useDispatch, useSelector } from 'react-redux';
import { ModeValue } from '../redux/action/ModeAction';
function NAVPAR(){
    const [Mode,setMode]=useState('white')
    const despatch=useDispatch()
    const modeSelector=useSelector((stat)=>stat.mode)
    const DarkMode=()=>{
        setMode(Mode!=='white'?'white':'dark')
        despatch(ModeValue(Mode))
    }
    // useEffect(()=>{
    //     despatch(modeValue({type:Mode,paylod:'mode'}))
    // },[])
    // console.log(selector ,Mode);
    return(
        <div className={`navpar ${modeSelector=='white'&&'whiteNav'}`}>
            <h2>Where in the world?</h2>
            <button onClick={DarkMode} className={` ${modeSelector=='white'&&'btnwhiteMode'}`}><span className={`material-symbols-outlined`}>dark_mode</span>Dark Mode</button>
        </div>
    )
}
export default NAVPAR