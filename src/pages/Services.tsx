import React from 'react'
import { Typography, Box, List } from '@mui/material'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import ServiceCard from '../components/ServiceCard'

const servicesList1 = [
	{
		key: 'k1',
		text: 'services.serviceFilling_text',
		label: 'services.serviceFilling',
		img: 'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757439860/6dd5ecf96ffeb88d0805d95521913cfc_ovpraj.jpg',
	},
	{
		key: 'k2',
		text: 'services.serviceProsthetics_text',
		label: 'services.serviceProsthetics',
		img: 'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757439970/protezirovanie-2-_5b767bc7ebacf_mkokwf.jpg',
	},
	{
		key: 'k3',
		text: 'services.serviceImplantation_text',
		label: 'services.serviceImplantation',
		img: 'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757441427/implantaciya_verno_kharkov_3-ua_b1cd2r.jpg',
	},
	{
		key: 'k4',
		text: 'services.serviceWhitening_text',
		label: 'services.serviceWhitening',
		img: 'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757440323/5b96da231674d3b91e1a508325d74dc6_qmidrj.jpg',
	},
	{
		key: 'k5',
		text: 'services.serviceCleaning_text',
		label: 'services.serviceCleaning',
		img: 'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757440393/frame-346-min-1_scstu9.png',
	},
	{
		key: 'k6',
		text: 'services.serviceConsultation_text',
		label: 'services.serviceConsultation',
		img: 'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757440525/consult-ffb69943_pqokj8.jpg',
	},
]

const servicesList = [
	'services.serviceFilling',
	'services.serviceProsthetics',
	'services.serviceImplantation',
	'services.serviceWhitening',
	'services.serviceCleaning',
	'services.serviceConsultation',
]

const Services: React.FC = () => {
	const { t } = useTranslation()
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
		>
			<Box>
				<Typography variant='h4'>{t('services.services_title')}</Typography>
				<List>
					<ServiceCard services={servicesList1} />
				</List>
			</Box>
		</motion.div>
	)
}

export default Services

{
	/* <ListItemText primary={t(service)} secondary={t('serviceDesc')} /> */
}
