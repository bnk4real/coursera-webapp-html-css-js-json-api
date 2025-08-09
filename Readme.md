# 7-Day Weather Forecast Application

A modern, responsive web application that provides 7-day weather forecasts for major cities worldwide using the 7Timer API.
This project is designed to help revise fundamental web development skills.

## Features

- **Real-time Weather Data**: Fetches live weather data from 7Timer API
- **City Selection**: Pre-populated dropdown with major cities from Europe and around the world
- **Weather Icons**: Visual weather representation with custom icons
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth animations and hover effects
- **Horizontal Scrolling**: Weather cards displayed in a single row with smooth scrolling
- **Auto-update**: Weather data updates automatically when a city is selected

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, and CSS Variables
- **JavaScript (ES6+)**: Fetch API for data retrieval and DOM manipulation
- **Bootstrap 5**: Responsive framework for layout and components
- **Google Fonts**: Inter font family for modern typography
- **7Timer API**: Weather data source

## Project Structure


## API Information

This application uses the **7Timer API** for weather data:

- **Base URL**: `https://www.7timer.info/bin/civillight.php`
- **Parameters**:
  - `lon`: Longitude coordinate
  - `lat`: Latitude coordinate  
  - `ac`: Altitude correction (0)
  - `unit`: Temperature unit (metric)
  - `output`: Response format (json)
  - `tzshift`: Timezone shift (0)

## Supported Cities

The application includes weather data for major cities including:

### European Cities included:
- Paris, France
- London, UK
- Rome, Italy
- Madrid, Spain
- Berlin, Germany
- Moscow, Russia
- Milan, Italy
- Frankfurt, Germany
- Stockholm, Sweden
- Budapest, Hungary
- Athens, Greece
- Dublin, Ireland
- Vienna, Austria
- Sofia, Bulgaria
- Ankara, Turkey
- Edinburgh, UK

### Global Cities included:
- New York, USA
- Los Angeles, USA
- Chicago, USA
- Tokyo, Japan
- Beijing, China
- Shanghai, China
- New Delhi, India
- Mumbai, India
- Singapore
- Sydney, Australia
- São Paulo, Brazil

## Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd coursera-webapp-html-css-js-json-api
