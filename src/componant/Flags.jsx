import "../style/flag.css"
import {useEffect, useState } from "react"
import { useSelector,useDispatch } from "react-redux"
import { routeAction } from "../redux/action/routeAction"
import { Link } from "react-router-dom"

function Flag(){
    const despatch=useDispatch()
    const modeSelector=useSelector((stat)=>stat.mode)
    const slsctorFlags=useSelector((stat)=>stat.flag)
    const conterySelector=useSelector((stat)=>stat.cotery)
    const [infoFlags,setInfoFlag]=useState([])
    useEffect(()=>{
            setInfoFlag(slsctorFlags)
    },[slsctorFlags])
    ////
console.log(conterySelector);

    ////

    const openContery=(event)=>{
        console.log(event);
        despatch(routeAction(event))
            console.log(typeof +event);

    }
    ////
    const contryS=infoFlags.filter((elm)=>elm.name.includes(conterySelector))
    const filterflag=contryS.length >= 1 ? contryS : infoFlags;
    const flag=filterflag.map((el)=>{

        

        return(
        
            <div key={el.numericCode} className={`contanerFlage ${modeSelector=='white'&&'whiteFlag'}`} onClick={()=>openContery(el.numericCode)}>
                <Link to={'/Countery'}>
                <img className="flagImg" src={el.flag} alt={el.name}/>
                </Link>
                <div className={`flagData ${modeSelector=='white'&&'flagDatawhite'}`} >
                    <h2><b>{el.name}</b></h2>
                    <p><b>Population:</b> {el.population}</p>
                    <p><b>Region:</b> {el.region}</p>
                    <p><b>Capital:</b> {el.capital}</p>
                </div>

           </div>
        
        )

    })

    return(
        <div className={`contaner`}>
        {flag}
        </div>
    )
}
export default Flag