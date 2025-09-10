import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Box, Fab, CssBaseline } from '@mui/material'
import ChatIcon from '@mui/icons-material/Chat'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Prices from './pages/Prices'
import Gallery from './pages/Gallery'
import Contacts from './pages/Contacts'
import Reviews from './pages/Reviews'
import ChatDialog from './components/ChatDialog'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const App: React.FC = () => {
	const { t } = useTranslation()
	const [chatOpen, setChatOpen] = React.useState(false)

	return (
		<Box sx={{ margin: '0 auto', maxWidth: 1200 }}>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					minHeight: '100vh',
				}}
			>
				<CssBaseline />
				<Header />
				<Box sx={{ flexGrow: 1, p: 3 }}>
					<motion.main
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.5 }}
					>
						<Routes>
							<Route path='/' element={<Home />} />
							<Route path='/about' element={<About />} />
							<Route path='/services' element={<Services />} />
							<Route path='/prices' element={<Prices />} />
							<Route path='/gallery' element={<Gallery />} />
							<Route path='/contacts' element={<Contacts />} />
							<Route path='/reviews' element={<Reviews />} />
						</Routes>
					</motion.main>
				</Box>
				<Footer />
				<Fab
					color='primary'
					aria-label='chat'
					sx={{ position: 'fixed', bottom: 16, right: 16 }}
					onClick={() => setChatOpen(true)}
				>
					<ChatIcon />
				</Fab>
				<ChatDialog open={chatOpen} onClose={() => setChatOpen(false)} />
			</Box>
		</Box>
	)
}

export default App
