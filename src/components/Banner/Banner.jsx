import banner1 from '../../assets/banner-img-1.png'
import banner2 from '../../assets/banner2.jpg'
const Banner = () => {
    return (
        <div className='bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,#fff_100%)]  border border-[#FFF] max-w-screen-2xl mx-auto py-12 rounded-3xl mt-10'>
            <div className="hero ">
                <div className="hero-content text-center">
                    <div className="">
                        <h1 className="text-5xl font-extrabold">Dependable Care, Backed by Trusted Professionals.</h1>
                        <p className="py-6">
                            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                        </p>
                        
                            <input type="text" placeholder="Search any Doctor" className="input rounded-2xl p-4 " />
                            <input className="btn bg-[#176AE5]  text-white rounded-2xl font-normal  ml-4" type="button" value="Search Now" />
                        
                        <div className='flex gap-6 mt-10'>
                            <img className='flex-1' src={banner1} alt="" />
                            <img className='flex-1 w-6 rounded-3xl' src={banner2} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;