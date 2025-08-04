import {Alert, Button, Form, FormGroup} from "react-bootstrap";
import {useState} from "react";
import {API_URL} from "../../../../config";
import {Spinner} from "reactstrap";
import {logIn} from "../../../../store/usersRedux";
import {useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import {fetchOrders} from "../../../../store/OrderRedux";
const Login = () => {

    const [login, setLogin] = useState(null);
    const [password, setPassword] = useState(null);
    const [status, setStatus] = useState(null); //null, loading , success, serverError, clientError,
    const dispatch = useDispatch();
    const navigate = useNavigate();

     const handleSubmit = (e) => {
        e.preventDefault();

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({login, password}),
        }

        setStatus('loading');
        fetch(API_URL + "/auth/login", options)
            .then(res => {
                if (res.status === 201) {
                    setStatus("success");
                    return res.json()
                    ;
                } else if (res.status === 400) {
                    setStatus("clientError");
                } else {
                    setStatus("serverError");
                }
            }).then(data => {
            dispatch(logIn({data}))
            dispatch(fetchOrders(data.user.id))
            navigate("/")
        })
        .catch(err => {
            console.log(err);
            setStatus("serverError");
        })
    }

    return (
        <Form className="col-12 col-sm-3 mx-auto" onSubmit={handleSubmit}>

            <h1>Login</h1>

            { status === 'success' && <Alert variant="success">
                <Alert.Heading>Success</Alert.Heading>
                <p>You have been successfully logged in!</p>

            </Alert>}
            { status === 'serverError' && <Alert variant="danger">
                <Alert.Heading>Something go wrong</Alert.Heading>
                <p>Unexpected error...</p>
            </Alert>}
            { status === 'clientError' && <Alert variant="danger">
                <Alert.Heading>Incorrect data</Alert.Heading>
                <p>Login or password is wrong</p>
            </Alert>}
            { status === 'loading' && <Spinner animation="border" role="status" className="d-block mx-auto" >
                    <span className="visually-hidden">Loading...</span>
                </Spinner>}

            <FormGroup className="mb-3" controlId="formLogin">
                <Form.Label>Login</Form.Label>
                <Form.Control type="text" value={login} onChange={e => setLogin(e.target.value)} placeholder="Enter login">
                </Form.Control>
            </FormGroup>

            <FormGroup className="mb-3" controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control type="text" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password">
                </Form.Control>
            </FormGroup>

            <Button variant="primary" type="submit">Sign in</Button>
        </Form>
    )
}

export default Login;