import { useEffect, useState, useTransition } from "react";
import { NavLink, useParams } from "react-router-dom"
import { Loader } from "../UI/Loader";
import { getCountryIndData } from "../../api/postApi";

export const CountryDetails = () => {
    const params = useParams();

    const [isPending, startTransition] = useTransition();
    const [country, setCountry] = useState();

    useEffect(() => {
        startTransition(async() => {
            const res = await getCountryIndData(params.id);
            setCountry(res.data[0]);
            console.log(res.data[0]);
            // console.log(Object.keys(res.data[0].name.nativeName));
            if(res.status === 200){
                setCountry(res.data[0]);
            }
        });
    }, [])

    if(isPending) return <Loader />

    return (
        <section className="card country-details-card container">
            <div className="container-card bg-white-box">
                {country && (
                    <div className="country-image grid grid-two-cols">
                        <img src={country.flags.svg} alt={country.flags.alt} />
                        <div className="country-content">
                            <p className="card-title">
                                {country.name.official}
                            </p>

                            <div className="infoContainer">
                                <p>
                                    <span className="card-description">Native Names:</span>
                                    {Object.keys(country.name.nativeName).map((key) => 
                                        country.name.nativeName[key].common).join(", ")}
                                </p>
                                <p>
                                    Population: 
                                    <span className="card-description"> 
                                     {country.population.toLocaleString()}
                                    </span>
                                </p>
                                <p>
                                    Region: 
                                    <span className="card-description">
                                        {country.region}
                                    </span>
                                </p>
                                <p>
                                    Sub Region: 
                                    <span className="card-description">
                                        {country.subregion}
                                    </span>
                                </p>
                                <p>
                                    Capital: 
                                    <span className="card-description">
                                        {country.capital[0]}
                                    </span>
                                </p>
                                <p>
                                    Top Level Domain: 
                                    <span className="card-description">
                                        {country.tld[0]}
                                    </span>
                                </p>
                                <p>
                                    Langages: 
                                    <span className="card-description"> 
                                        {Object.keys(country.languages).map((key) => country.languages[key]
                                        ).join(", ")}
                                    </span>
                                </p>
                                <p>
                                    Currencies: 
                                    <span className="card-description">
                                        {Object.keys(country.currencies)
                                        .map((key) => country.currencies[key].name).join(", ")}
                                    </span>
                                </p>
                            </div>

                        </div>
                    </div>
                )}

                <div className="country-card-backBtn">
                    <NavLink to="/country" className="backBtn">
                        <button>Go Back</button>
                    </NavLink>
                </div>

            </div>
        </section>
    )
}