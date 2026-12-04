/** @format */

import { NextResponse } from "next/server"

export function middleware(request) {
	// Obtenemos el token de las cookies
	const token = request.cookies.get("token")
	const { pathname } = request.nextUrl

	// Lista de rutas que queremos proteger
	const protectedRoutes = ["/dashboard", "/ejercicios"]

	// Si el usuario intenta acceder a una ruta protegida SIN token, lo redirigimos al login
	if (protectedRoutes.some((path) => pathname.startsWith(path)) && !token) {
		return NextResponse.redirect(new URL("/login", request.url))
	}

	// Si el usuario CON token intenta acceder a login/register, lo llevamos al dashboard
	if ((pathname.startsWith("/login") || pathname.startsWith("/register")) && token) {
		return NextResponse.redirect(new URL("/dashboard", request.url))
	}

	return NextResponse.next()
}

// Configuración para que el middleware solo se ejecute en las rutas que nos interesan
export const config = {
	matcher: ["/dashboard/:path*", "/ejercicios/:path*", "/login", "/register"],
}
