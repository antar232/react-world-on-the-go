import React, { use, useState } from 'react';
import Country from './Country';
import './countries.css'
const Countries = ({countriesPromise}) => {
    const [visitedCountries, setVisitedCountry] = useState([]);
    const [visitedFlags, setVisitedFlag ] = useState([]);
    const handleVisitedFlag = (flag) =>{
        console.log('flag need to be added', flag);
        const newVisitedFlag = [...visitedFlags, flag];
        setVisitedFlag(newVisitedFlag);
    }
    const handleVisitedCountries = (country) =>{
        console.log('handle visited country clicked', country);
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountry(newVisitedCountries);
    }
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    return(
        <div>
            <h3>In the world: {countries.length}</h3>
            <h3>Total Country visited: {visitedCountries.length}</h3>
            <ol>
                {
                    visitedCountries.map(country =>
                        <li key={country.cca3.cca3}>{country.name.common}</li>
                    )
                }
            </ol>
            <div className='visited-flag-container'>
                {
                    visitedFlags.map((flag, index)=> <img key={index} src={flag}></img>)
                }
            </div>
            <div className='countries'>
                {
                    countries.map(country => <Country key={country.cca3.cca3} country={country} handleVisitedCountries={handleVisitedCountries}
                    handleVisitedFlag = {()=>{handleVisitedFlag(country.flags.flags.png)}}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;