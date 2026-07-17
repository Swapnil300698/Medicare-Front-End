import axios from "axios";

const API="http://localhost:8080/api/appointments";

class AppointmentService{

    getAllAppointments(){

        return axios.get(API);

    }

    addAppointment(data){

        return axios.post(API,data);

    }

}

export default new AppointmentService();