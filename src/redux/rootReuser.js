import { combineReducers } from "redux";
import Flag from "./Reducers/flagReducar";
import conteryRed from "./reducers/conteryReducer";
import routeReducer from "./reducers/routeReducer";
import Mode from "./reducers/Modereducer";
// import flagstore from "./store";



const rootReduser=combineReducers({
    flag:Flag,
    mode:Mode,
    cotery:conteryRed,
    route:routeReducer

})
export default rootReduser