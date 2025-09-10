import React from 'react'
import { Button, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const AppointmentButton: React.FC = () => {
	const { t } = useTranslation()

	return (
		<Button variant='contained' component={Link} to='/contacts'>
			<Typography>{t('appointment_button')}</Typography>
		</Button>
	)
}

export default AppointmentButton
