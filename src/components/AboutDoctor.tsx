import React from 'react'
import { Box, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import styled from '@emotion/styled'

const AboutDoctor: React.FC = () => {
	const { t } = useTranslation()

	return (
		<StyledBox>
			<Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
				<Typography sx={{ fontSize: 18, fontWeight: 600, mb: 1 }}>
					{t('home.about_doctor_title')}
				</Typography>
				<Typography sx={{ fontSize: 14 }}>{t('home.about_doctor')}</Typography>
				<Typography sx={{ fontSize: 14 }}>{t('home.about_doctor2')}</Typography>

				<Typography sx={{ fontSize: 18, fontWeight: 600 }}>
					{t('home.educ_qualif_title')}
				</Typography>
				<ul>
					<li style={{ fontSize: 12 }}>{t('home.educ_qualif1')}</li>
					<li style={{ fontSize: 12 }}>{t('home.educ_qualif2')}</li>
					<li style={{ fontSize: 12 }}>{t('home.educ_qualif3')}</li>
					<li style={{ fontSize: 12 }}>{t('home.educ_qualif4')}</li>
				</ul>
			</Box>
			<Box sx={{ textAlign: 'center' }}>
				<img
					src='https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757430300/stomatolog-11-1024x683_kosx7t.png'
					alt='Alex'
					height={300}
				/>
			</Box>
		</StyledBox>
	)
}

export default AboutDoctor

const StyledBox = styled(Box)({
	display: 'grid',
	gridTemplateColumns: '1fr 30%',
	padding: '12px 40px',
	gap: 12,
	boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',

	'@media (max-width: 600px)': {
		display: 'flex',
		flexDirection: 'column-reverse',
		padding: '6px 20px',
	},
})
