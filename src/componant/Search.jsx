/* eslint-disable no-undef */

import { useEffect, useState} from "react"
import "../style/search.css"
import {  useDispatch, useSelector} from "react-redux"
import { Flagaction } from "../redux/action/Flagaction"
import { contery } from "../redux/action/conteryAction"

function Search(){
    const [selectedValue,setSelectevalue]=useState('allcontre')
    // const [inputValue,setInputValue]=useState('')
    const dispatch=useDispatch()
    const mode=useSelector((stet)=>stet.mode)
    useEffect(()=>{
        dispatch(Flagaction(selectedValue))
    },[selectedValue])
    const HandelSelect=(event)=>{
        setSelectevalue(event.target.value)
            dispatch(Flagaction(selectedValue))
    }
    // console.log(mode);
    const gitValue=(event)=>{
    //    setInputValue(event.target.value)
       dispatch(contery(event.target.value))
    }
    return(
        <div className={`search ${mode=='white'&&'whiteSearch'}`}>
            <div className="searchPyCantry">
                <button className={`btn ${mode=='white'&&'whiteinpute'}`}><span className="material-symbols-outlined ">search</span></button>
                <input className={` input ${mode=='white'&&'whiteinpute'}`} onChange={()=>gitValue(event)} type="text"placeholder="search for a contery ..."/>
            </div>
            <div className="searchPyRegon">
                <select className={`select ${mode=='white'&&'whiteinpute'}`}
                name="search" id="searchPyRegon"onChange={()=>HandelSelect(event)} >
                    <option value="allcontre">allcontre</option>
                    <option value="Africa">Africa</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania">Oceania</option>
                    <option value="Americas">Americas</option>
                </select>

            </div>
        </div>
    )
}
export default Search