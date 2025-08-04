import {useDispatch, useSelector} from "react-redux";
import CartProductCard from "../../features/CartProductCard/CartProductCard";
import {getProductById} from "../../../store/ProductsRedux";
import {Link, useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import {Button} from "react-bootstrap";

function CartPage() {

    const cartProducts = useSelector(state => state.cart || []);
    const products = useSelector(state => state.products || []);

    return (
        <div>
            {cartProducts.map(p => {
                const product = products.find(prod => prod.id === p.productId);
                console.log(product);
                return (
                    <CartProductCard
                        key={product.id}
                        id={p.id}
                        productId={product.id}
                        title={product.title}
                        price={product.price}
                        imageUrl={product.imageMain}
                        count={p.quantity}
                        orderDescription={p.orderDescription}
                    />
                );
            })}
            <div className="d-flex justify-content-center">
                {cartProducts.length === 0 ? (
                    <Button variant="primary" as={Link} to={`/`}>
                        GO CHOOSE
                    </Button>
                ) : (
                    <Button variant="primary" as={Link} to={`/order`}>
                        Make order
                    </Button>
                )}
            </div>
        </div>
    )
}

export default CartPage