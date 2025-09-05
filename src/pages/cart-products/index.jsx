import { useSelector } from "react-redux";
import { Products } from "../../components/products";
import styled from "styled-components";

const CartProducts = () => {
    const cartProducts = useSelector(state => state.cartProducts)

    return (
        <Container>
            <Titulo>Cart Products</Titulo>

            <section>
                <Products products={cartProducts} />
            </section>
        </Container>
    );
};

export { CartProducts };

const Container = styled.main`
    background-color: #4d4d4eff;
`;

const Titulo = styled.h1`
    color: #ecbb18ff;
`