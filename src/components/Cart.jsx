import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import OrderService from "../services/OrderService";
import "./Cart.css";
function Cart() {

    const [cart, setCart] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        let data = JSON.parse(localStorage.getItem("cart")) || [];

        setCart(data);

    }, []);

    const removeFromCart = (index) => {

        let updatedCart = [...cart];

        updatedCart.splice(index,1);

        setCart(updatedCart);

        localStorage.setItem("cart",JSON.stringify(updatedCart));

    };

    const placeOrder = () => {

        const user = JSON.parse(localStorage.getItem("user"));

        if(user==null){

            alert("Please Login First");

            return;

        }

        let total = 0;
        cart.forEach(item=>{
            total += item.price;

        });

        const order={
            totalAmount:total,
            status:"PLACED",
            paymentStatus:"PAID",
            user:{
                id:user.id
            }

        };

        OrderService.placeOrder(order)

        .then(()=>{

            alert("Order Placed Successfully");

            localStorage.removeItem("cart");

            setCart([]);

            navigate("/ordersuccess");

        })

        .catch((err)=>{

            console.log(err);

            alert("Order Failed");

        });

    };

    return(

        <div className="container">

            <h1>My Cart</h1>

            {

                cart.map((item,index)=>(
                    <div key={index}>
                        <img
                        src={item.image}
                        width="120"
                        alt={item.name}
                        />
                        <h3>{item.name}</h3>
                        <h4>₹ {item.price}</h4>
                        <button
                        onClick={()=>removeFromCart(index)}
                         className="btn1"> Remove </button>

                        <hr/>

                    </div>

                ))

            }

            {

                cart.length>0 &&

                <button

                onClick={placeOrder}
                className="btn2"

                >

                Place Order

                </button>

            }

        </div>

    );

}

export default Cart;