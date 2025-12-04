import data  from "../data.json";

// eslint-disable-next-line no-unused-vars
const Flag=(stat=data.data,Action)=>{
    const flagStat=Action.type=="allcontre"
    ?data.data
    :data.data.filter((el)=>el.region==Action.type);

    return flagStat.length==[]?stat:flagStat
}
export default Flag