import React from 'react'
import {
	Typography,
	Box,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableRow,
} from '@mui/material'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const pricesData = [
	{ service: 'services.serviceFilling', price: '1000 грн' },
	{ service: 'services.serviceProsthetics', price: '2500 грн' },
	{ service: 'services.serviceImplantation', price: '2500 грн' },
	{ service: 'services.serviceWhitening', price: '5000 грн' },
	{ service: 'services.serviceCleaning', price: '1700 грн' },
	{ service: 'services.serviceConsultation', price: '500 грн' },
]

const Prices: React.FC = () => {
	const { t } = useTranslation()
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
		>
			<Box>
				<Typography sx={{ ml: 1, mb: 2 }} variant='h4'>
					{t('prices')}
				</Typography>

				<Box
					sx={{
						boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
						borderRadius: 8,
					}}
				>
					<Table>
						<TableHead>
							<TableRow sx={{ backgroundColor: '#8bf0d8ff' }}>
								<TableCell sx={{ fontSize: 12, fontWeight: 600 }}>
									Послуга
								</TableCell>
								<TableCell
									sx={{ fontSize: 12, fontWeight: 600, textAlign: 'end' }}
								>
									Ціна
								</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{pricesData.map(row => (
								<TableRow key={row.service}>
									<TableCell>{t(row.service)}</TableCell>
									<TableCell
										sx={{ fontSize: 18, fontWeight: 600, textAlign: 'end' }}
									>
										{row.price}
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</Box>
			</Box>
		</motion.div>
	)
}

export default Prices
