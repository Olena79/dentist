import React, { useState } from 'react'
import { Box, Typography, TextField, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'
import ModalOk from './ModalOk'

const ContactForm: React.FC = () => {
	const { t } = useTranslation()
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [message, setMessage] = useState('')
	const [openModal, setOpenModal] = useState(false)

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (!name || !email) return
		setOpenModal(true)
	}

	return (
		<>
			<Box component='form' onSubmit={handleSubmit} sx={{ mt: 2 }}>
				<Typography variant='h6'>{t('contacts_page.booking_form')}</Typography>

				<Box sx={{ display: 'flex', gap: 4 }}>
					<TextField
						label={t('contacts_page.name')}
						fullWidth
						margin='normal'
						value={name}
						onChange={e => setName(e.target.value)}
					/>
					<TextField
						label='Email'
						fullWidth
						margin='normal'
						value={email}
						onChange={e => setEmail(e.target.value)}
					/>
				</Box>

				<TextField
					label={t('contacts_page.message')}
					fullWidth
					multiline
					rows={4}
					margin='normal'
					value={message}
					onChange={e => setMessage(e.target.value)}
				/>

				<Button type='submit' variant='contained' disabled={!name || !email}>
					{t('contacts_page.send')}
				</Button>
			</Box>

			{openModal && (
				<ModalOk
					open={openModal}
					onClose={() => setOpenModal(false)}
					title={t('modal_actions.modalC.title')}
					description={t('modal_actions.modalC.desc')}
					onButtonClick={() => setOpenModal(false)}
					buttonText={t('modal_actions.modalC.btn')}
				/>
			)}
		</>
	)
}

export default ContactForm
