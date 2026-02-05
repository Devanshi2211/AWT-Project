import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'
import { prisma } from './prisma'
import { NextResponse } from 'next/server'

const JWT_SECRET = process.env.JWT_SECRET as string

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is not defined')
}

/* =========================
   Types
========================= */
export interface TokenPayload {
  userId: number
  email: string
  role: string
}

/* =========================
   Password Helpers
========================= */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

export async function comparePassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

/* =========================
   JWT Helpers
========================= */
export function generateToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload
  } catch {
    return null
  }
}

/* =========================
   Get Current User (FIXED)
========================= */
export async function getCurrentUser(): Promise<TokenPayload | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth-token')?.value

  if (!token) return null

  return verifyToken(token)
}

/* =========================
   Auth Responses
========================= */
export function createAuthResponse(data: any, token: string) {
  const response = NextResponse.json(data)

  response.cookies.set('auth-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  })

  return response
}

export function createLogoutResponse() {
  const response = NextResponse.json({ success: true })
  response.cookies.delete('auth-token')
  return response
}

/* =========================
   Authenticate User
========================= */
export async function authenticateUser(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  })

  if (!user) return null

  const isValid = await comparePassword(password, user.password)
  if (!isValid) return null

  const payload: TokenPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
  }

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    token: generateToken(payload),
  }
}
