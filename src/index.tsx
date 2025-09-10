import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'
import reportWebVitals from './reportWebVitals'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { I18nextProvider } from 'react-i18next'
import i18n from './translater/i18n'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const theme = createTheme({
	palette: {
		primary: { main: '#8cd4f5ff', dark: '#44a9d7ff' }, // sea wave blue
		secondary: { main: '#49b37aff', dark: '#2b7974bd', light: '#8bf0d8ff' }, // green
		background: { default: '#FAF9F6' }, // light beige
	},
	typography: {
		fontFamily: 'OpenSans, sans-serif',
	},
})

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)
root.render(
	<React.StrictMode>
		<I18nextProvider i18n={i18n}>
			<ThemeProvider theme={theme}>
				<BrowserRouter>
					<App />
				</BrowserRouter>
			</ThemeProvider>
		</I18nextProvider>
	</React.StrictMode>
)

reportWebVitals()
