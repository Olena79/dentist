import React, { useState } from 'react'
import {
	AppBar,
	Toolbar,
	Button,
	MenuItem,
	Select,
	SelectChangeEvent,
	useMediaQuery,
	IconButton,
	Drawer,
	List,
	ListItemButton,
	ListItemText,
	Box,
	Typography,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Header: React.FC = () => {
	const { t, i18n } = useTranslation()
	const [drawerOpen, setDrawerOpen] = useState(false)
	const isMobile = useMediaQuery('(max-width:600px)')
	const isTablet = useMediaQuery('(min-width:600px) and (max-width:900px)')

	const handleLanguageChange = (event: SelectChangeEvent) => {
		i18n.changeLanguage(event.target.value as string)
	}

	const toggleDrawer = () => {
		setDrawerOpen(!drawerOpen)
	}

	const navLinks = [
		{ label: t('aboutUs.about_title'), path: '/about' },
		{ label: t('services.services_title'), path: '/services' },
		{ label: t('prices'), path: '/prices' },
		{ label: t('gallery'), path: '/gallery' },
		{ label: t('contacts'), path: '/contacts' },
		{ label: t('reviews'), path: '/reviews' },
	]

	return (
		<AppBar position='static'>
			<Toolbar sx={{ justifyContent: 'space-between' }}>
				{/* Logo */}
				<Button color='inherit' component={Link} to='/'>
					<Box sx={{ borderRadius: 6 }}>
						<img
							src='https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757422063/smiletooth_115551_vru4fs.png'
							alt='Logo'
							width={64}
							height={64}
							style={{ borderRadius: 6 }}
						/>
					</Box>
				</Button>

				{isMobile ? (
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						{/* Language Select */}
						<Select
							value={i18n.language}
							onChange={handleLanguageChange}
							color='secondary'
							variant='standard'
							sx={{ mr: 1, minWidth: 50 }}
						>
							<MenuItem value='ua'>{t('ua')}</MenuItem>
							<MenuItem value='en'>{t('en')}</MenuItem>
						</Select>

						{/* Burger Menu */}
						<IconButton color='inherit' onClick={toggleDrawer}>
							<MenuIcon />
						</IconButton>

						<Drawer anchor='right' open={drawerOpen} onClose={toggleDrawer}>
							<List sx={{ width: 250 }}>
								{navLinks.map(link => (
									<ListItemButton
										key={link.path}
										component={Link}
										to={link.path}
										onClick={toggleDrawer}
									>
										<ListItemText primary={link.label} />
									</ListItemButton>
								))}
							</List>
						</Drawer>
					</Box>
				) : (
					<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
						{navLinks.map(link => (
							<Button
								key={link.path}
								color='inherit'
								component={Link}
								to={link.path}
							>
								<Typography sx={{ fontSize: isTablet ? 12 : 16 }}>
									{link.label}
								</Typography>
							</Button>
						))}

						<Select
							value={i18n.language}
							onChange={handleLanguageChange}
							color='secondary'
							variant='standard'
							sx={{ ml: 1, fontSize: isTablet ? 12 : 16 }}
						>
							<MenuItem value='ua'>{t('ua')}</MenuItem>
							<MenuItem value='en'>{t('en')}</MenuItem>
						</Select>
					</Box>
				)}
			</Toolbar>
		</AppBar>
	)
}

export default Header
