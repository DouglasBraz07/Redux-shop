import styled, { keyframes } from "styled-components";
import { CartProductsCounter } from "../card-products-counter";

import { Link } from 'react-router-dom';

const Header = () => {

    return (
        <Container>
            <StyledLink to="/">
                <Title>Redux Shop</Title>
            </StyledLink>
            <CartProductsCounter />
        </Container>
    );
};

const Container = styled.header`
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #2c313f;
    color: #fff;
    padding: 20px 30px;
`;
const StyledLink = styled(Link)`
    text-decoration: none;
`;
// Estilizando o titulo pra vir da direita ate a posição atual
const slideIn = keyframes`
    from {
        transform: translatex(100%);
        opacity: 0;
    }
    to   {
        transform: translatex(0);
        opacity: 1;
    }
`;

const Title = styled.h1`
    color: #fff;
    font-size: 24px;
    font-weight: bold;
    animation: ${slideIn} 1s ease-out forwards;
`;

export { Header };