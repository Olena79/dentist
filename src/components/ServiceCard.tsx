import React from 'react'
import { Card, CardContent, CardMedia, Typography, Grid } from '@mui/material'
import { styled } from '@mui/material/styles'
import { useTranslation } from 'react-i18next'

interface Service {
	key: string
	text: string
	label: string
	img: string
}

interface Props {
	services: Service[]
}

const StyledCard = styled(Card)(() => ({
	maxWidth: 345,
	borderRadius: 16,
	boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
	transition: 'transform 0.3s ease',
	'&:hover': {
		transform: 'scale(1.03)',
	},
}))

const ServiceCard: React.FC<Props> = ({ services }) => {
	const { t } = useTranslation()

	return (
		<Grid container spacing={4} justifyContent='center'>
			{services.map(service => (
				<Grid item key={service.key} xs={12} sm={6} md={4}>
					<StyledCard>
						<CardMedia
							component='img'
							height='200'
							image={service.img}
							alt={t(service.label)}
						/>
						<CardContent>
							<Typography variant='h6' gutterBottom>
								{t(service.label)}
							</Typography>
							<Typography variant='body2' color='text.secondary'>
								{t(service.text)}
							</Typography>
						</CardContent>
					</StyledCard>
				</Grid>
			))}
		</Grid>
	)
}

export default ServiceCard
