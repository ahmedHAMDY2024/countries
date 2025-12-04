import { useState } from "react"
import { useSelector } from "react-redux"
import '../style/Contery.css'
import { Link } from "react-router-dom"
export const Countery=()=>{
    const modeSelector=useSelector((stat)=>stat.mode)
    const slsctorFlags=useSelector((stat)=>stat.flag)
    const slsctorRoute=useSelector((stat)=>stat.route)
    // const mode=useSelector((stet)=>stet.mode)
    const [infoFlags]=useState(slsctorFlags)

    const elm=infoFlags.filter((e)=>e.numericCode==slsctorRoute);
    // console.log(elm[0].borders);
    const borderCountire=elm[0].borders!=undefined&&elm[0].borders.map((el)=>{return(<button className="borderCountire">{el}</button>)})
    return(
        <>
            <div key={elm[0].numericCode} className={`contanerCard ${modeSelector=='white'&&'whiteFlag'}`}>
                <div className="imgBtn">
                <Link to={'/'} ><button className={`btnBack ${modeSelector=='white'&&'whiteFlag'}`}> back</button></Link>
                <img className="cardImg" src={elm[0].flag} alt={elm[0].name}/>
                </div>
                <div className={`cardData ${modeSelector=='white'&&'flagDatawhite'}`} >
                    <h1><b>{elm[0].name}</b></h1>
                    <div className="data">
                        <div>

                            <p><b>nativeName:</b> {elm[0].nativeName}</p>    
                            <p><b>Population:</b> {elm[0].population}</p>
                            <p><b>Region:</b> {elm[0].region}</p>
                            <p><b>Sup Region:</b> {elm[0].subregion}</p>
                            <p><b>Capital:</b> {elm[0].capital}</p>
                        </div>
                        <div>
                            <p><b>topLevelDomain:</b> {elm[0].topLevelDomain}</p>
                            <p><b>language:</b> {elm[0].languages[0].name}</p>
                            <p><b>currencies:</b> {elm[0].currencies[0].name !== undefined && elm[0].currencies[0].name}</p>

                        </div>
                    </div>
                    <div>
                        <span><b>borders countires :{borderCountire}</b></span>
                        {/* {elm[0].borders.map((el)=><button>{el}</button>)} */}
                    </div>
                </div>

           </div>
        </>
    )

}