import { useUser } from './userContext'
import { Navigate } from 'react-router-dom';


const PrivateRoute = ({children, role}) => {
    const {user} = useUser();

    //no incorrecto 
    if(!user){
        return <Navigate to="/" replace/>;
    }

    // rol incorrecto 
    if (role && user.role !==role) {
      return <Navigate TO = "/403" replace/>
    }
  return children;
};
export default PrivateRoute;