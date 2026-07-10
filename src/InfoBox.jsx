import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import "./InfoBox.css";

export default function InfoBox({info}){

    const WEATHER_IMAGES = {
        haze: "https://images.unsplash.com/photo-1673191898498-9bac443b2407?w=1000&auto=format&fit=crop&q=60",
        clear: "https://images.unsplash.com/photo-1601297183305-6df142704ea2?w=1000&auto=format&fit=crop&q=60",
        clouds: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1000&auto=format&fit=crop&q=60",
        rain: "https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=1000&auto=format&fit=crop&q=60",
    };

    const imageUrl = WEATHER_IMAGES[info.weather] || WEATHER_IMAGES.haze;

    return (
        <div className="InfoBox">
            <Card sx={{ maxWidth: 360, margin: "auto", borderRadius: 4, boxShadow: 6, overflow: "hidden" }}>
                <CardMedia
                    sx={{ height: 180 }}
                    image={imageUrl}
                    title={info.weather}
                />
                <CardContent sx={{ padding: 3 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="baseline" mb={1}>
                        <Typography variant="h5" fontWeight="600">
                            {info.city}
                        </Typography>
                        <Typography variant="h4" fontWeight="700" color="primary">
                            {Math.round(info.temp)}°C
                        </Typography>
                    </Box>

                    <Typography variant="body1" sx={{ textTransform: "capitalize", color: "text.secondary", mb: 2 }}>
                        {info.weather} · Feels like {Math.round(info.feelsLike)}°C
                    </Typography>

                    <Box display="flex" justifyContent="space-between" sx={{ borderTop: "1px solid #eee", pt: 2 }}>
                        <Box display="flex" alignItems="center" gap={0.5}>
                            <ArrowDownwardIcon fontSize="small" color="action" />
                            <Typography variant="body2">{Math.round(info.tempMin)}°C</Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={0.5}>
                            <ArrowUpwardIcon fontSize="small" color="action" />
                            <Typography variant="body2">{Math.round(info.tempMax)}°C</Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={0.5}>
                            <WaterDropIcon fontSize="small" color="action" />
                            <Typography variant="body2">{info.humidity}%</Typography>
                        </Box>
                    </Box>
                </CardContent>
            </Card>
        </div>
    );
}