import { Link } from "react-router";


const Doctor = ({ doctor }) => {
    const { id, name, image, degree,  registration_no } = doctor


    return (
        <div>
            <div className="card bg-base-100  shadow-sm">
                <figure className="md:px-10 pt-10">
                    <img
                        src={image}
                        alt="Shoes"
                        className="rounded-xl h-[248px]" />
                </figure>
                <div className="card-body items-center text-center">
                    <h2 className="card-title">{name}</h2>
                    <p>{degree}</p>
                    <div className="divider"></div>
                    <p>Reg No : <span>{registration_no}</span></p>
                    <div className="card-actions mt-2">
                        <Link to={`/doctor/${id}`}><button className="btn btn-outline rounded-2xl text-[#176AE5]">View Details</button></Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Doctor;