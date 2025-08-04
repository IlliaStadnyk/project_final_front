import {API_URL} from "../../../../config";
import {logOut} from "../../../../store/usersRedux";
import {useDispatch} from "react-redux";
import {useEffect} from "react";
import {useNavigate} from "react-router-dom";

const Logout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const options = {
            method: 'DELETE',
            credentials: 'include'
        };
        fetch(API_URL + '/auth/logout', options)
            .then((res) => {
                console.log(res.json());
                dispatch(logOut());
                navigate("/");
        }) // eslint-disable-next-line
    }, [dispatch]);

    return null;
}

export default  Logout;