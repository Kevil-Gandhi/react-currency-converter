# 💱 React Currency Converter

A modern, responsive currency converter built with React and Tailwind CSS. Features real-time exchange rates, glassmorphism UI design, and smooth animations.

## ✨ Features

- **🌍 Real-time Exchange Rates**: Live currency conversion using currency API
- **🔄 Quick Swap**: One-click currency swap with animated button
- **📱 Fully Responsive**: Works perfectly on desktop, tablet, and mobile
- **🎨 Modern UI**: Glassmorphism design with gradient backgrounds
- **⚡ Smooth Animations**: Hover effects and transitions throughout
- **💰 Exchange Rate Display**: Shows current conversion rate
- **🎯 Error Handling**: Graceful handling of API failures

## 🛠️ Tech Stack

- **React 19** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Currency API** - Real-time exchange rate data

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Kevil-Gandhi/react-currency-converter.git
cd react-currency-converter
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 How It Works

The app uses a custom React hook to fetch real-time currency data:

```jsx
// Custom hook for currency data
const currencyInfo = useCurrencyInfo(from);

// Convert currencies
const convert = () => {
  if (currencyInfo[to]) {
    setConvertedAmount(amount * currencyInfo[to]);
  }
};
```

## 🎨 Design Features

- **Glassmorphism Effects**: Backdrop blur with transparent backgrounds
- **Gradient Backgrounds**: Beautiful color transitions
- **Responsive Layout**: Mobile-first design approach
- **Interactive Elements**: Hover states and smooth transitions
- **Modern Typography**: Clean, readable fonts with proper hierarchy

## 🔧 Components

### InputBox Component
- Handles amount input and currency selection
- Responsive design with proper focus states
- Disabled state for conversion result

### useCurrencyInfo Hook
- Fetches real-time currency data
- Error handling for API failures
- Automatic updates when base currency changes

## 🌐 API Integration

Uses the free currency API for real-time exchange rates:
- **Endpoint**: `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{currency}.json`
- **Update Frequency**: Real-time
- **Supported Currencies**: 150+ global currencies

## 📱 Responsive Design

- **Mobile**: Stacked layout with full-width inputs
- **Tablet**: Optimized spacing and button sizes
- **Desktop**: Side-by-side layout with hover effects

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨💻 Author

**Kevil Gandhi**
- GitHub: [@Kevil-Gandhi](https://github.com/Kevil-Gandhi)

---

⭐ Star this repo if you found it helpful!