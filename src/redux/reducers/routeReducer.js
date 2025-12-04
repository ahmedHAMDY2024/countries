
const routeReducer=(stat='',Action)=>{
  
  if(Action.payload =='rout'){
  stat=Action.type
  }
return stat
}
export default routeReducer