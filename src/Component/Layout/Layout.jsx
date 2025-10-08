
import { Outlet } from 'react-router-dom'
import Headers from '../UI/Headers';
import Footers  from '../UI/Footers';

const Layout = () => {
  return (
    <>
    <Headers/>
    <Outlet/>
    <Footers/>

    </>
  )
}

export default Layout