import { Outlet } from "react-router-dom"
import Nav from '../Components/Nav'

const Mainlayout = () => {
  return (
    <div className="abc">
       <Nav/>
      <Outlet/>
    </div>
  );
};

export default Mainlayout;