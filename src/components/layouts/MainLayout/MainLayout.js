import MainMenu from './../MainMenu/MainMenu';
import {Container} from "reactstrap";
import Footer from "../Footer/Footer";

const MainLayout = ({ children }) => (
    <div>
        <MainMenu />
        <Container>
           {children}
        </Container>
        <Footer />
    </div>
);

export default MainLayout;
