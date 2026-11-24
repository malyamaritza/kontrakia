import { http, HttpResponse } from 'msw'
import { db } from '@/mocks/db'
import type { ApiResponse, Me, Profile } from '@/types/api'

export const authHandlers = [
  // POST /auth/login
  http.post('*/auth/login', async ({ request }) => {
    const body = (await request.json()) as { email?: string; password?: string }
    const user = db.users.find(
      (u) => u.email.toLowerCase() === body.email?.toLowerCase() && u.password === body.password
    )

    if (!user) {
      return HttpResponse.json(
        {
          message: 'Email atau kata sandi tidak cocok.',
          errors: {
            email: ['Kredensial yang diberikan tidak cocok dengan data kami.'],
          },
        },
        { status: 422 }
      )
    }

    db.currentUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      account_status: user.account_status,
      email_verified_at: user.email_verified_at,
      profile: user.profile,
    }

    const response: ApiResponse<Me> = {
      data: db.currentUser,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response, {
      status: 200,
      headers: {
        'Set-Cookie': `auth_session=${user.id}; Path=/; HttpOnly; SameSite=Lax`,
      },
    })
  }),

  // POST /auth/register
  http.post('*/auth/register', async ({ request }) => {
    const body = (await request.json()) as {
      role: 'requester' | 'vendor'
      entity_type: 'individual' | 'business'
      name: string
      email: string
      password: string
      password_confirmation: string
      display_name: string
      phone: string
      address: string
      description?: string
    }

    const exists = db.users.some((u) => u.email.toLowerCase() === body.email?.toLowerCase())
    if (exists) {
      return HttpResponse.json(
        {
          message: 'Email sudah terdaftar.',
          errors: {
            email: ['Email sudah digunakan oleh akun lain.'],
          },
        },
        { status: 422 }
      )
    }

    const newUser = {
      id: db.users.length + 1,
      name: body.name,
      email: body.email,
      password: body.password,
      role: body.role,
      account_status: 'active',
      email_verified_at: new Date().toISOString(),
      profile: {
        entity_type: body.entity_type,
        display_name: body.display_name,
        phone: body.phone,
        address: body.address,
        description: body.description || null,
        profile_photo_url: null,
      },
    }

    db.users.push(newUser)

    db.currentUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      account_status: newUser.account_status,
      email_verified_at: newUser.email_verified_at,
      profile: newUser.profile,
    }

    const response: ApiResponse<Me> = {
      data: db.currentUser,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response, {
      status: 201,
      headers: {
        'Set-Cookie': `auth_session=${newUser.id}; Path=/; HttpOnly; SameSite=Lax`,
      },
    })
  }),

  // POST /auth/logout
  http.post('*/auth/logout', () => {
    db.currentUser = null
    return new HttpResponse(null, {
      status: 204,
      headers: {
        'Set-Cookie': 'auth_session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT',
      },
    })
  }),

  // GET /me
  http.get('*/me', () => {
    if (!db.currentUser) {
      return HttpResponse.json(
        {
          message: 'Belum terautentikasi.',
        },
        { status: 401 }
      )
    }

    const response: ApiResponse<Me> = {
      data: db.currentUser,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),

  // PUT /me/profile
  http.put('*/me/profile', async ({ request }) => {
    if (!db.currentUser) {
      return HttpResponse.json({ message: 'Belum terautentikasi.' }, { status: 401 })
    }

    const body = (await request.json()) as Partial<Profile>

    const user = db.users.find((u) => u.id === db.currentUser?.id)
    if (user) {
      user.profile = {
        ...user.profile,
        ...body,
      }
      db.currentUser.profile = { ...user.profile }
    }

    const response: ApiResponse<Me> = {
      data: db.currentUser,
      meta: { timestamp: new Date().toISOString() },
    }

    return HttpResponse.json(response)
  }),
]
