import {useNavigate} from "react-router-dom";
export default function ProtectedAdminRoute ({children}){
  const navigate = useNavigate();
 const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));


if (!token || user?.role !== 'admin') {
   navigate('/')
    return ;
  }
  

    return  children
    
}