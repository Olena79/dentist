import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import UK from './uk.json'
import EN from './en.json'

const resources = {
	ua: UK,
	en: EN,
}

i18n.use(initReactI18next).init({
	resources,
	lng: 'ua', // Default UA
	interpolation: {
		escapeValue: false,
	},
})

export default i18n
