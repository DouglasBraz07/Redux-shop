import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { addProductsToCart } from "../../store/actions/cart"

const Product = ({ name, price }) => {

  const dispatch = useDispatch()
  const cartProducts = useSelector(state => state.cartProducts);
//Verificando se o produto já está no carrinho
  const productInCart = cartProducts.some(product => product.name === name);

    return (
        <ListItem>
            <div>
                <h3>{name}</h3>
                <p>
                    {price.toLocaleString("pt-br", {
                        minimumFractionDigits: 2,
                        style: "currency",
                        currency: "BRL",
                    })}
                </p>
            </div>
            <Button
            disabled={productInCart}
            onClick={() => dispatch(addProductsToCart({ name, price }))}>
                  {productInCart ? "No carrinho" : "Adicionar ao carrinho"}
            </Button>
        </ListItem>
    );
};

const ListItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 15px 0;               
  padding: 15px 20px;           
  background-color: #2f3042;
  border-radius: 12px;          
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); 
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
  }

  h3 {
    margin: 0;
    color: #fff;
  }

  p {
    margin: 5px 0 0;
    color: #ccc;
  }
`

const Button = styled.button`
    border-radius: 10px;
    padding: 10px;
    background-color: #ff6347;
    color: #fff;
    border: none;
    cursor: pointer;
`

export { Product };