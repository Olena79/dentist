import React, { useState } from 'react'
import { Box, IconButton, Typography } from '@mui/material'
import { styled, useMediaQuery } from '@mui/system'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'
import ArrowBackIos from '@mui/icons-material/ArrowBackIos'
import ArrowForwardIos from '@mui/icons-material/ArrowForwardIos'

const ThoughtBox = styled('div')({
	position: 'relative',
	background: '#f0f8ff',
	borderRadius: '20px',
	padding: '16px 24px',
	fontStyle: 'italic',
	color: '#333',
	boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
	margin: 12,
	height: 245,
	maxWidth: 270,
	display: 'flex',
	flexDirection: 'column',
	justifyContent: 'flex-start',
})

interface Comment {
	id: string
	name: string
	text: string
}

interface ReviewBoxProps {
	reviews: Comment[]
}

const CommentBox: React.FC<ReviewBoxProps> = ({ reviews }) => {
	const { t } = useTranslation()
	const isMobile = useMediaQuery('(max-width:730px)')
	const itemsPerSlide = isMobile ? 1 : 2

	const [current, setCurrent] = useState(0)

	const nextSlide = () => {
		setCurrent(prev =>
			prev + itemsPerSlide < reviews.length ? prev + itemsPerSlide : 0
		)
	}

	const prevSlide = () => {
		setCurrent(prev =>
			prev - itemsPerSlide >= 0
				? prev - itemsPerSlide
				: Math.max(reviews.length - itemsPerSlide, 0)
		)
	}

	const visibleReviews = reviews.slice(current, current + itemsPerSlide)

	return (
		<Box sx={{ maxWidth: 700, margin: '0 auto', position: 'relative' }}>
			{/* Стрелки */}
			<IconButton
				onClick={prevSlide}
				sx={{
					position: 'absolute',
					left: isMobile ? 0 : -30,
					top: '40%',
					zIndex: 2,
					backgroundColor: '#fff',
					transition: '0.5s',
					boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
					'&:hover': { backgroundColor: '#8cd4f5ff' },
				}}
			>
				<ArrowBackIos />
			</IconButton>

			<IconButton
				onClick={nextSlide}
				sx={{
					position: 'absolute',
					right: isMobile ? 0 : -30,
					top: '40%',
					zIndex: 2,
					backgroundColor: '#fff',
					boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
					transition: '0.5s',
					'&:hover': { backgroundColor: '#8cd4f5ff' },
				}}
			>
				<ArrowForwardIos />
			</IconButton>

			{/* Слайдер */}
			<AnimatePresence mode='wait'>
				<motion.div
					key={current}
					initial={{ opacity: 0, x: 50 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0, x: -50 }}
					transition={{ duration: 0.4 }}
					style={{ display: 'flex', justifyContent: 'center' }}
				>
					{visibleReviews.map(rev => (
						<ThoughtBox key={rev.id}>
							<Typography
								sx={{
									fontWeight: 700,
									borderBottom: '1px solid #8cd4f5ff',
									width: 'fit-content',
									mb: 1,
								}}
							>
								{t(rev.name)}
							</Typography>
							<Typography>{t(rev.text)}</Typography>
						</ThoughtBox>
					))}
				</motion.div>
			</AnimatePresence>
		</Box>
	)
}

export default CommentBox
