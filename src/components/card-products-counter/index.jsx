import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartPlus } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export const CartProductsCounter = () => {

  const cartProducts = useSelector(state => state.cartProducts)

    return (
        <Container>
            <Link to="/cart-products">
                <FontAwesomeIcon icon={faCartPlus} />
                <span>{cartProducts.length}</span>
            </Link>
        </Container>
    );
};

const Container = styled.div`
    position: relative;
    display: inline-block;

    a {
      text-decoration: none;
      color: #fff;
    }

    span {
      position: absolute;
      top: -8px; 
      right: -10px; 
      background: red;
      font-size: 10px;
      font-weight: bold;
      border-radius: 50%;
      padding: 2px 6px;
    }
        
    &:hover {
      opacity: 0.8;
    }
`