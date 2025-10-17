
import { useContext } from "react";
import { RiRegisteredLine } from "react-icons/ri";
import { Link } from "react-router";
import { useDoctorContext } from "../../Context/useDoctorContext";

const DoctorDetailsCard = ({ doctorDetailsCard }) => {
    const { id, image, name, days, registration_no, degree, details, medical_college, consultation_fee } = doctorDetailsCard

    const {handleBookAppointment} = useContext(useDoctorContext)
    

    return (
        <div className="md:max-w-screen-xl mx-auto mb-20">
            <div className="mt-10 ">
                <div className=" md:flex bg-[#FFF]  shadow-sm rounded-3xl">
                    <div className="flex-1 mt-8 md:px-32  rounded-2xl">
                        <figure>
                            <img className="  rounded-2xl "
                                src={image}
                                alt="Album" />
                        </figure>
                    </div>
                    <div className="card-body flex-3 ">
                        <h2 className="text-3xl font-medium">
                            {name}
                        </h2>
                        <p className="text-lg">{degree}</p>
                        <p>work at</p>
                        <p className="text-xl">{medical_college}</p>
                        <p>{details}</p>
                        <div className="divider"></div>
                        <p className="flex gap-2 text-lg font-medium items-center"> <span className="text-xl"><RiRegisteredLine /></span> Reg No: {registration_no}</p>
                        <div className="divider"></div>
                        <p><span className="font-bold text-xl">Availability:</span> {days.map((day, index) => <button className="ml-4 border border-[#FFA00033] bg-[#FFA0001A] p-2 rounded-xl font-medium text-[#FFA000]" key={index}>{day}</button>)}</p>
                        <p className="mt-4"><span className="text-lg  font-extrabold">Consultation Fee:</span> <span className="ml-10 font-medium  text-[#176AE5]">Taka : {consultation_fee}</span></p>

                    </div>
                </div>
            </div>

            {/* Book Appointment Now */}
            <div className="bg-[#FFFFFF] mt-6 rounded-2xl p-20">
                <h2 className="text-center text-2xl font-extrabold">Book an Appointment sss</h2>
                <div className="flex justify-between px-20 mt-10">
                    <p className="font-black">Availability</p>
                    <button className="bg-[#09982F1A] text-[#09982F] border border-[#09982F33] font-medium py-2 px-7 rounded-2xl">Doctor Available Today</button>
                </div>
                <Link to={'/myBooking'}><button onClick={()=>handleBookAppointment(id)} className="mt-20 btn btn-block rounded-2xl text-white bg-[#176AE5] font-bold text-xl p-6">Book Appointment Now</button></Link>
            </div>

        </div>
    );
};

export default DoctorDetailsCard;