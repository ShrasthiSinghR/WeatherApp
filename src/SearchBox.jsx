import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import { useState } from "react";

export default function SearchBox({updateInfo}){
    let[city, setCity]=useState("");
    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="fdbb938c9f66d715937b867fcf64a7c5"

    let getWeatherInfo=async()=>{
      let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonResponse = await response.json();
      return {
        city:city,
        temp:jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity:jsonResponse.main.humidity,
        feelsLike:jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };
    }

    let handleChange=(evt)=>{
        setCity(evt.target.value);
    }

    let handleSubmit = async (evt) => {
        evt.preventDefault();
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
        setCity("");
    }

    return(
        <Box sx={{ maxWidth: 360, margin: "auto", mb: 4 }}>
            <form onSubmit={handleSubmit}>
                <Box display="flex" gap={1} alignItems="flex-start">
                    <TextField
                        id="city"
                        label="City Name"
                        variant="outlined"
                        required
                        fullWidth
                        size="small"
                        value={city}
                        onChange={handleChange}
                    />
                    <Button variant="contained" type="submit" sx={{ height: 40, whiteSpace: "nowrap" }}>
                        Search
                    </Button>
                </Box>
            </form>
        </Box>
    );
}