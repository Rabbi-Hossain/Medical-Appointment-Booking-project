import {  useState } from "react";
import Doctor from "../Doctor/Doctor";
import { useLoaderData } from "react-router";

const Doctors = () => {

    const [showAll, setShowAll] = useState(false)

    const doctorsLoad = useLoaderData()

    const doctors = showAll ? doctorsLoad : doctorsLoad.slice(0, 6)


    return (
        <div className="md:max-w-screen-xl mx-auto py-20">
            <div className="text-center space-y-5">
                <h2 className="text-5xl font-extrabold">Our Best Doctors</h2>
                <p>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
                {
                    doctors.map(doctor => <Doctor key={doctor.id} doctor={doctor}></Doctor>)
                }
                
            </div>
            <div className="text-center mt-10">
                <button onClick={()=>setShowAll(!showAll)}  className=" border btn border-indigo-500 text-[#176AE5]">{showAll ? 'Show Less' : 'Show All'}</button>
            </div>
        </div>
    );
};

export default Doctors;