# 🌤️ Weather App

A simple, clean weather app built with React and Material UI. Search for any city and get real-time weather info including temperature, humidity, and min/max temps.

## Features

- 🔍 Search weather by city name
- 🌡️ Displays current temperature, "feels like" temperature, min/max temp
- 💧 Shows humidity
- 🎨 Clean UI built with Material UI (MUI) components
- ⚡ Fast dev experience powered by Vite

## Tech Stack

- **React** – UI library
- **Vite** – build tool and dev server
- **Material UI (MUI)** – component library for styling
- **OpenWeatherMap API** – weather data source

## Getting Started

### Prerequisites

- Node.js installed on your machine
- An API key from [OpenWeatherMap](https://openweathermap.org/api)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/ShrasthiSinghR/weather-app.git
   cd weather-app
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Add your OpenWeatherMap API key
   
   Create a `.env` file in the root folder and add:
   ```
   VITE_API_KEY=your_api_key_here
   ```

4. Start the development server
   ```bash
   npm run dev
   ```

5. Open the app in your browser at `http://localhost:5173`

## Project Structure

```
src/
├── App.jsx          # Root component
├── WeatherApp.jsx    # Main app logic, holds weather state
├── SearchBox.jsx      # City search input and API call
├── InfoBox.jsx         # Displays weather info in a card
└── InfoBox.css
```

## How It Works

1. User enters a city name in the search box
2. On submit, the app fetches weather data from the OpenWeatherMap API
3. The returned data (temperature, humidity, weather description, etc.) is stored in state
4. `InfoBox` displays the data in a styled MUI card

## Future Improvements

- [ ] 5-day forecast view
- [ ] Dark mode toggle
- [ ] Search history / recent cities
- [ ] Geolocation-based weather (auto-detect user's city)
- [ ] Loading and error states for failed API calls

## Author

Built by Shrasthi Singh 💙

## License

This project is open source and available under the [MIT License](LICENSE).
