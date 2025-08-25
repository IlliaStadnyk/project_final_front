import MainMenu from './../MainMenu/MainMenu';
import {Container} from "reactstrap";
import Footer from "../Footer/Footer";

function MainLayout ({ children }) {
    return (
        <div>
            <MainMenu/>
            <Container>
                {children}
            </Container>
            <Footer/>
        </div>
    )
}

export default MainLayout;
