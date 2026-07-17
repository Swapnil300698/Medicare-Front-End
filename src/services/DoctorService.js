import axios from "axios";

const API_URL = "http://localhost:8080/api/doctors";

class DoctorService {

    // Fetch All Doctors
    getAllDoctors() {
        return axios.get(API_URL);
    }

    // Fetch Doctor By Id
    getDoctorById(id) {
        return axios.get(`${API_URL}/${id}`);
    }

    // Add Doctor
    addDoctor(doctor) {
        return axios.post(API_URL, doctor);
    }

    // Update Doctor
    updateDoctor(id, doctor) {
        return axios.put(`${API_URL}/${id}`, doctor);
    }

    // Delete Doctor
    deleteDoctor(id) {
        return axios.delete(`${API_URL}/${id}`);
    }

    // Filter by Specialization
    getDoctorBySpecialization(specialization) {
        return axios.get(`${API_URL}/filter?specialization=${specialization}`);
    }

    filterDoctor(specialization){

    return axios.get(

        `http://localhost:8080/api/doctors/filter?specialization=${specialization}`

    );

}
}

export default new DoctorService();