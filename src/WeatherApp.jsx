import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo]= useState({ 
        city:"Delhi",
        feelsLike: 24.84,
        temp: 25.05,
        tempMin:25.05,
        tempMax:25.05,
        humidity:47,
        weather:"haze",
    });

    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo);
    }

    return ( 
        <Box sx={{ 
            minHeight: "100vh", 
            padding: 4, 
            background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)" 
        }}>
            <Typography variant="h4" align="center" fontWeight="700" color="white" mb={4}>
                🌤️ Weather App
            </Typography>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </Box>
    );
}