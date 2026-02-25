import { Route, Routes } from "react-router-dom"
import { lazy } from "react"
import { AuthLayout } from "@/app/layouts/auth-layout"
import { MainLayout } from "@/app/layouts/main-layout"

// PAGES
const LoginPage = lazy(() =>
	import("@/pages/auth/login").then((module) => ({ default: module.LoginPage })),
)
const RegistrationPage = lazy(() =>
	import("@/pages/auth/registration").then((module) => ({ default: module.RegistrationPage })),
)
const MainPage = lazy(() => import("@/pages/main").then((module) => ({ default: module.MainPage })))
const NotFoundPage = lazy(() =>
	import("@/pages/not-found").then((module) => ({ default: module.NotFoundPage })),
)

export const AppRouter = () => {
	return (
		<Routes>
			<Route path={"/"} element={<MainLayout />}>
				<Route index element={<MainPage />} />
			</Route>

			<Route path={"/auth"} element={<AuthLayout />}>
				<Route path='login' element={<LoginPage />} />
				<Route path='registration' element={<RegistrationPage />} />
			</Route>

			<Route path='*' element={<NotFoundPage />} />
		</Routes>
	)
}
