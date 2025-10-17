import { useLoaderData, useParams } from "react-router";
import DoctorDetailsCard from "../DoctorDetailsCard/DoctorDetailsCard";



const DoctorDetails = () => {

    const {doctorId }= useParams()
    const AllDoctors = useLoaderData()

    const singleDoctor = AllDoctors.filter(doctor=>doctor.id == doctorId)

    return (
        <div>
            {
                singleDoctor.map(doctorDetailsCard=><DoctorDetailsCard key={doctorDetailsCard.id}  doctorDetailsCard={doctorDetailsCard}></DoctorDetailsCard>)
            }
        </div>
    );
};

export default DoctorDetails;