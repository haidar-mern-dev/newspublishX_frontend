import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserInfo } from '../../api/admin';
import { setUser } from '../../store/actions/userActions';

function UserWrapper(props) {
  const dispatch = useDispatch()
  const {token, userId} = useSelector((state) => state.auth);
  const user = useSelector((state) => state.user.user);
  const { children } = props;
  const getUser = async (userId) => {
    try {
      const res = await getUserInfo({user_id: userId});
      if (res.success) {
        dispatch(setUser(res.data));
      }
    } catch (error) {
      console.log("unable to get user data", error);
    }
  }
  useEffect(() => {
    if ((token || userId) && !user) {
      getUser(userId)
    }
  }, [token, userId, user]);


  return <>{children}</>;
}

UserWrapper.propTypes = {
  children: PropTypes.node.isRequired,
};

export default UserWrapper;