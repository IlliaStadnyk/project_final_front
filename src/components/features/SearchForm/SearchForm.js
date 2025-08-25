import {Button, Form} from "react-bootstrap";
import {useState} from "react";
import {useDispatch} from "react-redux";
import {fetchProducts, getProducts, searchProducts} from "../../../store/ProductsRedux";

function SearchForm () {
    const [inputValue, setInputValue] = useState('');
    const dispatch = useDispatch();

    const handleChange = async (e) => {
        e.preventDefault();
        if (inputValue === ""){
            dispatch(fetchProducts());
        } else {
            dispatch(searchProducts(inputValue));
        }
    }

    return (
        <Form onSubmit={handleChange} className="d-flex align-items-center mb-3 justify-content-center">
            <Form.Group controlId="inputValue" className="mb-0" style={{ width: '20vw' }}>
                <Form.Control
                    type="text"
                    placeholder="Search..."
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                />
            </Form.Group>
            <Button type="submit" className="ms-2">
                Search
            </Button>
        </Form>
    )
}

export default SearchForm