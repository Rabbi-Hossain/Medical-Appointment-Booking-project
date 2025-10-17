
import Banner from "../../components/Banner/Banner";
import MedicalService from "../../components/MedicalService/MedicalService";
import Doctors from "../../components/Doctors/Doctors";
import { useLoaderData } from "react-router";


const Home = () => {

    const BookData = useLoaderData()

    return (
        <div>

            <Banner></Banner>
            <Doctors BookData={BookData}></Doctors>
            <MedicalService></MedicalService>

        </div>
    );
};

export default Home;