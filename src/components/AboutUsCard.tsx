import React from 'react'
import { Box, Typography } from '@mui/material'
import { styled } from '@mui/material/styles'
import { useTranslation } from 'react-i18next'

interface CardItem {
	key: string
	title: string
	text: string
	img: string
}

interface Props {
	items: CardItem[]
}

const StyledBox = styled(Box)({
	display: 'grid',
	gridTemplateColumns: '1fr 30%',
	padding: '12px 40px',
	gap: 20,
	alignItems: 'center',
	boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',
	borderRadius: 12,
	backgroundColor: '#fff',
	transition: 'transform 0.3s ease, box-shadow 0.3s ease',
	'&:hover': {
		transform: 'translateY(-4px)',
		boxShadow: 'rgba(0,0,0,0.15) 0px 6px 20px',
	},

	'@media (max-width: 600px)': {
		display: 'flex',
		flexDirection: 'column-reverse',
		padding: '6px 20px',
		textAlign: 'center',
	},
})

const AboutUsCard: React.FC<Props> = ({ items }) => {
	const { t } = useTranslation()

	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
			{items.map(item => (
				<StyledBox key={item.key}>
					<Box
						sx={{
							display: 'flex',
							flexDirection: 'column',
							gap: 2,
							justifyContent: 'center',
						}}
					>
						<Typography sx={{ fontWeight: 600, fontSize: 18 }}>
							{t(item.title)}
						</Typography>
						<Typography sx={{ fontSize: 14, color: 'text.secondary' }}>
							{t(item.text)}
						</Typography>
					</Box>
					<img src={item.img} alt={item.key} width={200} />
				</StyledBox>
			))}
		</Box>
	)
}

export default AboutUsCard
