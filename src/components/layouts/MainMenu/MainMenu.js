import {
    Collapse,
    Navbar,
    NavbarBrand,
    Nav,
    NavItem,
    NavLink
} from 'reactstrap';
import {Link} from "react-router-dom";
import {useSelector} from "react-redux";

const MainMenu = () => {
    const user = useSelector((state) => state.user);

    return (
        <div>
            <Navbar color="dark" dark expand="md">
                <NavbarBrand tag={Link} to="/">Offers</NavbarBrand>
                <Collapse isOpen={false} navbar>
                    <Nav className="ms-auto align-items-center" navbar>
                        <NavItem>
                            <NavLink tag={Link} to="/">Home</NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink tag={Link} to="/cart">Cart</NavLink>
                        </NavItem>
                        {/*{!user ? (*/}
                        {/*    <>*/}
                        {/*        <NavItem>*/}
                        {/*            <NavLink tag={Link} to="/login">Login</NavLink>*/}
                        {/*        </NavItem>*/}
                        {/*        <NavItem>*/}
                        {/*            <NavLink tag={Link} to="/register">Register</NavLink>*/}
                        {/*        </NavItem>*/}
                        {/*    </>*/}
                        {/*) : (*/}
                        {/*    <>*/}
                        {/*        <NavItem>*/}
                        {/*            <NavLink tag={Link} to="/logout">Sign out</NavLink>*/}
                        {/*        </NavItem>*/}
                        {/*    </>*/}
                        {/*)}*/}
                    </Nav>
                </Collapse>
            </Navbar>
        </div>
    );
}

export default MainMenu;