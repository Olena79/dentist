import React from 'react'
import { Typography, Box, Link } from '@mui/material'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import ContactForm from '../components/ContactForm'

const Contacts: React.FC = () => {
	const { t } = useTranslation()

	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
		>
			<Box>
				<Typography sx={{ mb: 2, textAlign: 'center' }} variant='h4'>
					{t('contacts')}
				</Typography>
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'center',
					}}
				>
					<Box
						sx={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							gap: 2,
							border: `1px solid #8cd4f587`,
							width: 400,
							borderRadius: 2,
							padding: 2,
						}}
					>
						{/* Адреса + карта */}
						<Box
							sx={{
								display: 'flex',
								flexDirection: 'column',
								alignItems: 'center',
								gap: 2,
							}}
						>
							<Box
								sx={{
									display: 'flex',
									alignItems: 'center',
									gap: 2,
								}}
							>
								<Typography sx={{ fontWeight: 600, fontSize: 12 }}>
									{t('contacts_page.address_title')}
								</Typography>
								<Typography>{t('contacts_page.address')}</Typography>
							</Box>
							<iframe
								title='map'
								src='https://www.google.com/maps?q=Мукачево,+вул.+Миру+12&output=embed'
								width='300'
								height='200'
								style={{ border: '2px solid #8cd4f5ff', borderRadius: 8 }}
								loading='lazy'
							></iframe>
						</Box>

						<Box
							sx={{
								display: 'flex',
								alignItems: 'center',
								gap: 14,
								borderBottom: '1px solid #8cd4f5ff',
							}}
						>
							<Typography sx={{ fontSize: 12, fontWeight: 600 }}>
								{t('contacts_page.phone_title')}
							</Typography>
							<Typography>
								<Link
									href='tel:+380672222222'
									underline='hover'
									color='secondary'
								>
									+380672222222
								</Link>
							</Typography>
						</Box>

						<Box
							sx={{
								display: 'flex',
								alignItems: 'center',
								gap: 10,
								borderBottom: '1px solid #8cd4f5ff',
							}}
						>
							<Typography sx={{ fontSize: 12, fontWeight: 600 }}>
								{t('contacts_page.email_title')}
							</Typography>
							<Typography>
								<Link
									href='mailto:dentist@gmail.com'
									underline='hover'
									color='secondary'
								>
									dentist@gmail.com
								</Link>
							</Typography>
						</Box>

						<Box
							sx={{
								display: 'flex',
								gap: 10,
								borderBottom: '1px solid #8cd4f5ff',
							}}
						>
							<Typography>
								<Link
									href='https://www.instagram.com/your__dentist_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=='
									underline='hover'
									color='secondary'
								>
									<img
										src='https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757487239/icons8-instagram-48_s0bkii.png'
										alt='Insta'
										width={48}
										height={48}
									/>
								</Link>
							</Typography>
							<Typography>
								<Link
									href='https://www.facebook.com/deniel.logoida'
									underline='hover'
									color='secondary'
								>
									<img
										src='https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757487239/icons8-facebook-%D0%BD%D0%BE%D0%B2%D1%8B%D0%B9-48_ndclai.png'
										alt='Facebook'
									/>
								</Link>
							</Typography>
						</Box>
					</Box>
				</Box>

				<ContactForm />
			</Box>
		</motion.div>
	)
}

export default Contacts
