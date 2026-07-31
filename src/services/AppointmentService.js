import axios from "axios";

const API = "http://localhost:8080/api/appointments";

class AppointmentService {

    addAppointment(data) {

        return axios.post(API, data);

    }

    getMyAppointments(id) {

        return axios.get(`${API}/user/${id}`);

    }

}

export default new AppointmentService();