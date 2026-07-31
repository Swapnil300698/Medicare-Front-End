import axios from "axios";

const API = "http://localhost:8080/api/orders";

class OrderService {

    placeOrder(order){

        return axios.post(API + "/place", order);

    }

}

export default new OrderService();