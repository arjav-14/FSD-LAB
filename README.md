# React Calculator

A complete, modern calculator application built with React.js featuring a beautiful UI and full calculator functionality.

## Features

- **Basic Operations**: Addition, subtraction, multiplication, and division
- **Advanced Functions**: Percentage calculations and sign toggling
- **Modern UI**: Glass-morphism design with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Keyboard Support**: Easy-to-use button interface
- **Real-time Display**: Large, clear display for numbers and results

## Project Structure

```
react-calculator/
|-- public/
|   `-- index.html          # HTML template
|-- src/
|   |-- components/
|   |   |-- Calculator.js   # Main calculator component
|   |   `-- Calculator.css  # Calculator styles
|   |-- App.js              # Main app component
|   |-- App.css             # App styles
|   |-- index.js            # Entry point
|   `-- index.css           # Global styles
|-- package.json            # Dependencies and scripts
`-- README.md               # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download the project files
2. Navigate to the project directory:
   ```bash
   cd react-calculator
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm start
```

The application will open in your default browser at `http://localhost:3000`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

## Usage

The calculator works like a standard calculator:

1. **Number buttons (0-9)**: Input numbers
2. **Operation buttons (+, -, ×, ÷)**: Perform calculations
3. **Equals (=)**: Calculate the result
4. **Clear (AC)**: Reset the calculator
5. **Plus/Minus (+/-)**: Toggle the sign of the current number
6. **Percent (%)**: Convert the current number to a percentage
7. **Decimal (.)**: Add decimal points to numbers

## Technologies Used

- **React 18**: Modern React with hooks
- **CSS3**: Advanced styling with animations and transitions
- **JavaScript ES6+**: Modern JavaScript features
- **React Scripts**: Create React App for development and building

## Design Features

- **Glass-morphism UI**: Modern frosted glass effect
- **Gradient Background**: Beautiful purple gradient
- **Smooth Animations**: Hover effects and transitions
- **Responsive Layout**: Adapts to all screen sizes
- **Shadow Effects**: Depth and dimension

## Calculator Logic

The calculator implements:
- State management for current display, previous values, and operations
- Proper order of operations
- Decimal number support
- Error handling for division by zero
- Continuous calculation support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.
