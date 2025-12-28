import React from "react";

const subwayOptions = [
    {
        name: "Арбатская",
        code: "Arbat",
    },
    {
        name: "Александровский сад",
        code: "Alexanders Garden",
    },
    {
        name: "Московская",
        code: "Moscow",
    },
    {
        name: "Парк Культуры",
        code: "Culture",
    },
    {
        name: "Театральная",
        code: "Theatr"
    }
]

const FilterCafes = ({ selectedSubway, setSelectedSubway }) => {

    const handleChange = (e) => {
        setSelectedSubway(e.target.value);
    };

    return (
        <div className='controls'>
            <select onChange={(e) => handleChange(e)} value={selectedSubway} name="subway" id="subway">
                <option value="All">Все</option>
                {subwayOptions.map((option) => (
                    <option key={option.code} value={option.code}>
                        {option.name}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default FilterCafes
