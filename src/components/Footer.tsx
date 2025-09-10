import React from 'react'
import { Box, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

const Footer: React.FC = () => {
	const { t } = useTranslation()

	return (
		<Box
			sx={{
				bgcolor: 'primary.main',
				color: 'white',
				p: 2,
				textAlign: 'center',
				boxShadow: 'rgba(0, 0, 0, 0.55) 0px 5px 15px',
			}}
		>
			<Typography>{t('footer.text1')}</Typography>
			<Typography>{t('footer.text2')}</Typography>
		</Box>
	)
}

export default Footer
