/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from "react";



export const useDoctorContext = createContext('');

const DoctorProvider = ({children})=>{

    const [appointment, setAppointment] = useState([])

    const handleBookAppointment = (id)=>{
        const newDoctor = [...appointment, id]
        setAppointment(newDoctor)
        console.log(id);
    }
    console.log(appointment);

    const data = {
        appointment,
        handleBookAppointment,
        setAppointment
    }

    return(
        <useDoctorContext.Provider value={data}>
            {children}
        </useDoctorContext.Provider>
    )

}

export default DoctorProvider