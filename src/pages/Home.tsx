import React from 'react'
import { Typography, Box } from '@mui/material'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import ImageCarousel from '../components/ImageCarousel'
import AppointmentButton from '../components/AppointmentButton'
import CommentBox from '../components/CommentBox'
import { reviews } from './Reviews'

const images = [
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410271/20230215_153908_%D0%A7%D1%82%D0%BE_%D0%B4%D0%B5%D0%BB%D0%B0%D0%B5%D1%82_%D1%81%D1%82%D0%BE%D0%BC%D0%B0%D1%82%D0%BE%D0%BB%D0%BE%D0%B3_qd2xti.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410338/vent-stomatologia_x0lw1y.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410801/kak-stat-uspeshnym-stomatologom_pvmtwu.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410338/vent-stomatologia_x0lw1y.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410759/dental-clinic-moscow-design_htqil5.webp',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410230/stomatolog-1-1024x683_yiwqlo.png',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410830/066c121e752fa677b0f8cafb9baf_e2w5dx.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410945/depositphotos_338139838-stock-photo-digital-illustration-teeth-colour-background_rct6dg.webp',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410987/img_2295-optimized_j19g1f.avif',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757411052/populyarnye-mify-o-stomatologii_l7ryrh.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410878/images_swbggv.jpg',
]

const Home: React.FC = () => {
	const { t } = useTranslation()
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
		>
			<Box sx={{ color: '#051128ff' }}>
				<Typography
					sx={{ fontWeight: 600, textAlign: 'start', mb: 2 }}
					variant='h5'
				>
					{t('home.welcome')}
				</Typography>
				<Typography
					sx={{ fontWeight: 500, textAlign: 'end', paddingLeft: '30%', mb: 1 }}
					variant='h6'
				>
					{t('home.welcome_desc')}
				</Typography>

				<ImageCarousel images={images} />

				<Box
					sx={{
						textAlign: 'center',
						padding: '0 10%',
					}}
				>
					<Typography sx={{ margin: '20px 0', fontWeight: 600, fontSize: 18 }}>
						{t('home.main_desc')}
					</Typography>
					<Typography sx={{ margin: '20px 0', fontWeight: 600, fontSize: 18 }}>
						{t('home.main_desc2')}
					</Typography>
				</Box>
				<Box sx={{ textAlign: 'center', mb: 8, mt: 8 }}>
					<AppointmentButton />
				</Box>

				<CommentBox reviews={reviews} />
			</Box>
		</motion.div>
	)
}

export default Home
