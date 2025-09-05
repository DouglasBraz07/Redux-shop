# 🛒 Redux Shop Inicial

## 🎯 Propósito da aplicação

Este projeto foi desenvolvido para **praticar e consolidar os conceitos fundamentais do Redux** dentro de uma aplicação React.  
A ideia é simular um **mini e-commerce**, onde o usuário pode:

-   visualizar produtos,
    
-   adicioná-los ao carrinho,
    
-   remover itens,
    
-   acompanhar a quantidade total de produtos no ícone do carrinho.
    

O foco principal não é a interface final, mas sim a **implementação do fluxo Redux** do início ao fim.

----------

## 🛠️ Tecnologias utilizadas

-   **React** → construção da interface.
    
-   **Redux** → gerenciamento de estado global.
    
-   **React Redux** → integração do Redux com os componentes React.
    
-   **React Router DOM** → gerenciamento das páginas/rotas.
    
-   **Styled Components** → estilização de componentes.
    

----------

## ✨ Funcionalidades

-   Listagem de produtos mockados a partir de um JSON.
    
-   Adição de produtos ao carrinho através de uma **action** (`ADD_PRODUCT_TO_CART`).
    
-   Remoção de produtos do carrinho através de uma **action** (`REMOVE_PRODUCT_FROM_CART`).
    
-   Contador dinâmico no ícone do carrinho mostrando o número de itens.
    
-   Página exclusiva para exibir os produtos adicionados.
    

----------

## 🧩 Decisões de desenvolvimento

-   Os produtos são identificados inicialmente apenas por **name** e **price**, pois são os dados mínimos para simular a lógica do carrinho.
    
-   O botão de adicionar/remover foi decidido com base na presença do item no estado global. Se o produto já estiver no carrinho, o botão muda para "Remover".
    
-   A separação em **actions, reducers e store** dentro da pasta `store/` segue o padrão de organização do Redux, facilitando manutenção e escalabilidade.
    
-   O contador do carrinho (`CartProductsCounter`) foi implementado como um componente independente para reaproveitamento no header.
    

----------

## ▶️ Como rodar o projeto

`# Clone o repositório git clone https://github.com/SEU_USUARIO/redux-shop-inicial.git # Entre na pasta do projeto  cd redux-shop-inicial # Instale as dependências npm install # Rode a aplicação npm run dev` 

Acesse em: **[http://localhost:5173/](http://localhost:5173/)**

----------

📌 Esse projeto serve como **base de aprendizado** para qualquer aplicação que utilize Redux, podendo ser expandido no futuro com:

-   cálculo do valor total do carrinho,
    
-   controle de quantidades,
    
-   persistência no localStorage,
    
-   integração com uma API real.
