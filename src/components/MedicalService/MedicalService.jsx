
import CountUp from 'react-countup';
import service1 from '../../assets/success-doctor.png'
import service2 from '../../assets/success-patients.png'
import service3 from '../../assets/success-review.png'
import service4 from '../../assets/success-staffs.png'
import { useInView } from 'react-intersection-observer';


const MedicalService = () => {

    const {ref, inView}= useInView({
        triggerOnce: false,
        threshold: 0.3,
    })

    return (
      
            <div className="md:max-w-screen-xl mx-auto mt-20">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold mb-4">We Provide Best Medical Services</h2>
                    <p className="text-xl font-bold">Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
                </div>
                {/*  */}
                <div className="mt-10 p-10 md:flex gap-10">
                    {/* card 1 */}
                    <div className="card card-border bg-base-100 p-12">
                        <div className="card-body space-y-3">
                            <img className="h-[100px]" src={service1} alt="" />
                            <p ref={ref} className="md:text-5xl font-bold "><span>{inView && <CountUp duration={2.75}  end={100} />}</span>+</p>
                            <p className="">Total Doctors</p>
                        </div>
                    </div>
                    {/* card 2 */}
                    <div className="card card-border bg-base-100 p-12 ">
                        <div className="card-body ">
                            <img className="h-[100px]" src={service3} alt="" />
                            <p ref={ref} className="text-5xl font-bold"><span>{inView && <CountUp duration={2.75} end={467} />}</span>+</p>
                            <p className="">Total Reviews</p>
                        </div>
                    </div>
                    {/* card 3 */}
                    <div className="card card-border bg-base-100 p-12 ">
                        <div className="card-body space-y-3">
                            <img className="h-[100px]" src={service2} alt="" />
                            <p ref={ref} className="text-5xl font-bold"><span>{inView && <CountUp duration={2.75} end={1900} />}</span>+</p>
                            <p className="">Patients</p>
                        </div>
                    </div>
                    {/* card 4 */}
                    <div className="card card-border bg-base-100 p-12 ">
                        <div className="card-body space-y-3">
                            <img className="h-[100px]" src={service4} alt="" />
                            <p ref={ref} className="text-5xl font-bold"><span>{inView && <CountUp duration={2.75} end={300} />}</span>+</p>
                            <p className="">Total Stuffs</p>
                        </div>
                    </div>

                </div>
            </div>
            
        

    );
};



export default MedicalService;


