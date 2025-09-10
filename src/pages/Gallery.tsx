import React from 'react'
import { Box, Grid } from '@mui/material'
import { motion } from 'framer-motion'

const images = [
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410230/stomatolog-1-1024x683_yiwqlo.png',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410271/20230215_153908_%D0%A7%D1%82%D0%BE_%D0%B4%D0%B5%D0%BB%D0%B0%D0%B5%D1%82_%D1%81%D1%82%D0%BE%D0%BC%D0%B0%D1%82%D0%BE%D0%BB%D0%BE%D0%B3_qd2xti.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410338/vent-stomatologia_x0lw1y.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410801/kak-stat-uspeshnym-stomatologom_pvmtwu.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410830/066c121e752fa677b0f8cafb9baf_e2w5dx.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410878/images_swbggv.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410945/depositphotos_338139838-stock-photo-digital-illustration-teeth-colour-background_rct6dg.webp',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410987/img_2295-optimized_j19g1f.avif',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757411052/populyarnye-mify-o-stomatologii_l7ryrh.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757410759/dental-clinic-moscow-design_htqil5.webp',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757440323/5b96da231674d3b91e1a508325d74dc6_qmidrj.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757440525/consult-ffb69943_pqokj8.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757441427/implantaciya_verno_kharkov_3-ua_b1cd2r.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757444745/images_3_eop3yn.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757444823/lab-techician-male-looking-through-microscope_vshgmw.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757443014/fdr-smart-x-main-2_s9ypfj.jpg',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757444311/lechenie-detskih-zubov-pod-sedaciej-5-1_pwutin.webp',
	'https://res.cloudinary.com/dsgqhwqr7/image/upload/v1757444551/images_2_wbfwn5.jpg',
]

const Gallery: React.FC = () => {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
		>
			<Grid container spacing={2}>
				{images.map((img, index) => (
					<Grid item xs={12} sm={6} md={4} key={index}>
						<Box
							sx={{
								width: '100%',
								height: 250,
								overflow: 'hidden',
								borderRadius: 2,
							}}
						>
							<img
								src={img}
								alt={`Gallery ${index + 1}`}
								style={{
									width: '100%',
									height: '100%',
									objectFit: 'cover',
								}}
							/>
						</Box>
					</Grid>
				))}
			</Grid>
		</motion.div>
	)
}

export default Gallery
