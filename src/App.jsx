import {Routes,Route,Navigate} from "react-router-dom";
import UserHome from "./user/Home";
import AdminHome from "./admin/Home";
import Products from "./user/Products";

const App = () => {
  return(
    <Routes>
     
       <Route path="/admin/home" element={<AdminHome />} />
       <Route path="/user/home" element={<UserHome />} >
              <Route path="products" element={<Products />} />
       
       </Route>
    </Routes>
  )
}
export default App;