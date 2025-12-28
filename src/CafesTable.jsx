import React, { useEffect, useState } from "react";
import FilterCafes from "./FilterCafes";
import axios from "axios";


const CafesTable = () => {
    const [cafes, setCafes] = useState([])
    const [selectedSubway, setSelectedSubway] = useState('All');

    useEffect(() => {
        axios.get('/cafes')
            .then(({ data }) => {
                setCafes(data.cafes)
            })
    }, [])

    const filteredCafes = (selectedSubway === 'All')
        ? cafes
        : cafes.filter((cafe) => cafe.subwayCode === selectedSubway);


    return (
        <div className='cafesTable'>
            <FilterCafes selectedSubway={selectedSubway} setSelectedSubway={setSelectedSubway} />
            <ul className="cardsList">
                {filteredCafes.map((item) =>
                    <li key={item.id} className="card">
                        <img src={"https://via.placeholder.com/150" && item.img} alt={item.name} />
                        <h2>{item.name}</h2>
                        <p>{item.decs}</p>
                        <p>{item.address}</p>
                        <p>Subway: {item.subwayCode}</p>
                        <p>{item.workTime}</p>
                    </li>)
                }
            </ul>
        </div>
    )
}

export default CafesTable
