// eslint-disable-next-line no-unused-vars
const Mode=(stat='',Action)=>{
    if(Action.paylaod=='mode'){

        stat=Action.type
    }
    return stat
}
export default Mode