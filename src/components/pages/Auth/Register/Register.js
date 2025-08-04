import {Alert, Button, Form, FormGroup} from "react-bootstrap";
import {useState} from "react";
import {API_URL} from "../../../../config";
import {Spinner} from "reactstrap";

const Register = () => {
    const [login, setLogin] = useState(null);
    const [password, setPassword] = useState(null);
    const [phoneNumber, setPhoneNumber] = useState(null);
    const [avatar, setAvatar] = useState(null);
    const [status, setStatus] = useState(null); //null, loading , success, serverError, clientError, loginError

    const handleSubmit =  e => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("login", login);
        formData.append("password", password);
        formData.append("phoneNumber", phoneNumber);
        formData.append("avatar", avatar);

        const option ={
            method: "POST",
            body: formData,
        }

        setStatus('loading');
        fetch(API_URL + "/auth/register", option)
            .then(res => {
                if (res.status === 201) {
                    setStatus("success");
                } else if (res.status === 400) {
                    setStatus("clientError");
                } else if (res.status === 401) {
                    setStatus("loginError");
                } else {
                    setStatus("serverError");
                }
            })
    }

    return (
        <Form className="col-12 col-sm-3 mx-auto" onSubmit={handleSubmit}>

            <h1>Register</h1>
            { status === 'success' && <Alert variant="success">
                <Alert.Heading>Success</Alert.Heading>
                <p>You have been successfully registered! Now you can log in...</p>

            </Alert>
            }
            { status === 'serverError' && <Alert variant="danger">
                <Alert.Heading>Something go wrong</Alert.Heading>
                <p>Unexpected error...</p>
            </Alert>
            }
            { status === 'clientError' && <Alert variant="danger">
                <Alert.Heading>Not enough data</Alert.Heading>
                <p>You have to fill all fields</p>
            </Alert>
            }
            { status === 'loginError' && <Alert variant="warning">
                <Alert.Heading>Login  already in use</Alert.Heading>
                <p>You have to use other login</p>
            </Alert>
            }
            { status === 'loading' &&
            <Spinner animation="border" role="status" className="d-block mx-auto" >
                <span className="visually-hidden">Loading...</span>
            </Spinner>
            }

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

            <FormGroup className="mb-3" controlId="formPhone">
                <Form.Label>Phone number</Form.Label>
                <Form.Control type="tel" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} placeholder="Phone number">
                </Form.Control>
            </FormGroup>

            <Button variant="primary" type="submit">Register</Button>
        </Form>
    )
}

export default Register