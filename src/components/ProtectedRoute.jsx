import PropTypes from 'prop-types';
import { useSelector, useDispatch } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { setRedirectPath } from '../store/actions/authActions';

const ProtectedRoute = ({ children }) => {
  const { token } = useSelector(state => state.auth);
  const location = useLocation();
  const dispatch = useDispatch();
  
  if (!token) {
    dispatch(setRedirectPath(location.pathname));
    return <Navigate to="/login" />;
  }
  
  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ProtectedRoute;
