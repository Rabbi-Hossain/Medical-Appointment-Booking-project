import { useContext } from "react";
import { useDoctorContext } from "../../Context/useDoctorContext";
import { useLoaderData } from "react-router";

const MyBooking = () => {

    const {appointment} = useContext(useDoctorContext)
    const id = appointment.map(doctorId=> parseInt(doctorId))
    const allDoctors = useLoaderData()

    const doctors = allDoctors.filter(doctor=>id.includes(doctor.id))
    console.log(doctors);
    

    
    return (
        <div>
            <h2>This is my Booking project</h2>
        </div>
    );
};

export default MyBooking;