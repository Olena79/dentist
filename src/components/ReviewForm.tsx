import React, { useState } from 'react'
import { Box, Typography, TextField, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'
import ModalOk from './ModalOk'
import styled from '@emotion/styled'

const StyledBox = styled(Box)({
	boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
	padding: '28px 32px',
	borderRadius: 6,
})

const ReviewForm: React.FC = () => {
	const { t } = useTranslation()
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [message, setMessage] = useState('')
	const [openModal, setOpenModal] = useState(false)

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (!name || !email || !message) return
		setOpenModal(true)
		setName('')
		setEmail('')
		setMessage('')
	}

	return (
		<StyledBox>
			<Box component='form' onSubmit={handleSubmit} sx={{ mt: 2 }}>
				<Typography variant='h6'>{t('reviews_page.booking_form')}</Typography>

				<Box sx={{ display: 'flex', gap: 4 }}>
					<TextField
						label={t('contacts_page.name')}
						fullWidth
						margin='normal'
						value={name}
						onChange={e => setName(e.target.value)}
						sx={{
							backgroundColor: '#e9fffaff',
							borderRadius: 2,
						}}
					/>
					<TextField
						label='Email'
						fullWidth
						margin='normal'
						value={email}
						onChange={e => setEmail(e.target.value)}
						sx={{
							backgroundColor: '#e9fffaff',
							borderRadius: 2,
						}}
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
					sx={{
						backgroundColor: '#e3f4fbff',
						borderRadius: 2,
					}}
				/>

				<Button
					type='submit'
					variant='contained'
					disabled={!name || !email || !message}
				>
					{t('contacts_page.send')}
				</Button>
			</Box>

			{openModal && (
				<ModalOk
					open={openModal}
					onClose={() => setOpenModal(false)}
					title={t('modal_actions.modalR.title')}
					description={t('modal_actions.modalR.desc')}
					onButtonClick={() => setOpenModal(false)}
					buttonText={t('modal_actions.modalR.btn')}
				/>
			)}
		</StyledBox>
	)
}

export default ReviewForm
