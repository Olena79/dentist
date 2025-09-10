import React from 'react'
import { Typography, Box } from '@mui/material'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import CommentBox from '../components/CommentBox'
import ReviewForm from '../components/ReviewForm'

export const reviews = [
	{
		id: 'rew1',
		name: 'reviews_page.review1_name',
		text: 'reviews_page.review1_text',
	},
	{
		id: 'rew2',
		name: 'reviews_page.review2_name',
		text: 'reviews_page.review2_text',
	},
	{
		id: 'rew3',
		name: 'reviews_page.review3_name',
		text: 'reviews_page.review3_text',
	},
	{
		id: 'rew4',
		name: 'reviews_page.review4_name',
		text: 'reviews_page.review4_text',
	},
	{
		id: 'rew5',
		name: 'reviews_page.review5_name',
		text: 'reviews_page.review5_text',
	},
	{
		id: 'rew6',
		name: 'reviews_page.review6_name',
		text: 'reviews_page.review6_text',
	},
]

const Reviews: React.FC = () => {
	const { t } = useTranslation()
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
		>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: 4,
					mb: 3,
					position: 'relative',
					overflow: 'hidden',
					backgroundImage:
						'url(https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410338/vent-stomatologia_x0lw1y.jpg)',
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					'&::before': {
						content: '""',
						position: 'absolute',
						inset: 0,
						background: 'rgba(255, 255, 255, 0.8)',
						zIndex: 0,
					},
				}}
			>
				<Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
					<Typography variant='h4'>{t('reviews')}</Typography>
					<CommentBox reviews={reviews} />
					<ReviewForm />
				</Box>
			</Box>
		</motion.div>
	)
}

export default Reviews
