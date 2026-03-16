import React, {useState } from 'react';
import './country.css'

const Country = ({country, handleVisitedCountries,handleVisitedFlag}) => {
    const [visited, setVisited] = useState(false);
    console.log(country.name.common)
    const handleVisited = ()=>{
        setVisited(!visited);
        handleVisitedCountries(country);
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {
            country.area.area > 300000 ? "Big Country" : 
            'Small Country'}</p>
            <button onClick={handleVisited}>
                {
                    visited ? 'visited' : 'Not visited'
                }
            </button>
            <button onClick={handleVisitedFlag}>Add visited flag</button>
        </div>
    );
};

export default Country;