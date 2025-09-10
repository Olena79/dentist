import React from 'react'
import { Typography, Box } from '@mui/material'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import AboutDoctor from '../components/AboutDoctor'
import AboutUsCard from '../components/AboutUsCard'

const WeUseList = [
	{
		key: 'eq1',
		title: 'aboutUs.equpment',
		text: 'aboutUs.equpment_text',
		img: 'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757443014/fdr-smart-x-main-2_s9ypfj.jpg',
	},
	{
		key: 'eq2',
		title: 'aboutUs.healing',
		text: 'aboutUs.healing_text',
		img: 'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757444745/images_3_eop3yn.jpg',
	},
	{
		key: 'eq3',
		title: 'aboutUs.approach',
		text: 'aboutUs.approach_text',
		img: 'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757444311/lechenie-detskih-zubov-pod-sedaciej-5-1_pwutin.webp',
	},
	{
		key: 'eq4',
		title: 'aboutUs.guaranty',
		text: 'aboutUs.guaranty_text',
		img: 'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757444823/lab-techician-male-looking-through-microscope_vshgmw.jpg',
	},
	{
		key: 'eq5',
		title: 'aboutUs.schedule',
		text: 'aboutUs.schedule_text',
		img: 'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757444551/images_2_wbfwn5.jpg',
	},
]

const About: React.FC = () => {
	const { t } = useTranslation()
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
		>
			<AboutDoctor />
			<Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 4 }}>
				<Typography sx={{ fontWeight: 600 }} variant='h6'>
					{t('aboutUs.what_we_use')}
				</Typography>
				<AboutUsCard items={WeUseList} />
			</Box>
		</motion.div>
	)
}

export default About
