import { Button } from "@/shared/ui/button"
import { useTranslation } from "react-i18next"

export const LangSwitcher = () => {
	const { t, i18n } = useTranslation()
	const toggleLanguage = () => {
		i18n.changeLanguage(i18n.language === "ru" ? "en" : "ru")
	}

	return <Button onClick={toggleLanguage}>{t("Язык")}</Button>
}
