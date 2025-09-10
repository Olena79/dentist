import React, { useEffect, useState } from 'react'
import {
	Dialog,
	DialogTitle,
	DialogContent,
	Typography,
	TextField,
	Button,
	Box,
} from '@mui/material'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

interface ChatDialogProps {
	open: boolean
	onClose: () => void
}

const ChatDialog: React.FC<ChatDialogProps> = ({ open, onClose }) => {
	const { t } = useTranslation()
	const [messages, setMessages] = useState<string[]>([])
	const [input, setInput] = useState('')
	const [typing, setTyping] = useState(true)

	useEffect(() => {
		if (open) {
			setTyping(true)
			setTimeout(() => {
				setMessages([t('chatWelcome')])
				setTyping(false)
			}, 2000) // Simulate typing delay
		}
	}, [open, t])

	const handleSend = () => {
		if (input.trim()) {
			setMessages([...messages, input])
			setInput('')
			// Simulate response
			setTyping(true)
			setTimeout(() => {
				setMessages(prev => [...prev, `${t('chat.answer')}`])
				setTyping(false)
			}, 1500)
		}
	}

	return (
		<Dialog open={open} onClose={onClose}>
			<DialogTitle>{t('chat.title')}</DialogTitle>
			<DialogContent
				sx={{
					border: '1px solid #a5ebc6ff',
					padding: 2,
					margin: 1,
					borderRadius: 4,
				}}
			>
				<Box sx={{ minHeight: 200 }}>
					{messages.map((msg, index) => (
						<Typography key={index}>{msg}</Typography>
					))}
					{typing && (
						<motion.span
							animate={{ opacity: [0, 1, 0] }}
							transition={{ repeat: Infinity, duration: 1 }}
						>
							{t('chat.typing')}
						</motion.span>
					)}
				</Box>
				<TextField
					sx={{ mb: 2 }}
					value={input}
					onChange={e => setInput(e.target.value)}
					fullWidth
					label={t('contacts_page.message')}
				/>
				<Button onClick={handleSend} variant='contained'>
					{t('contacts_page.send')}
				</Button>
			</DialogContent>
		</Dialog>
	)
}

export default ChatDialog
