import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(request) {
  try {
    // Check authentication
    const authCookie = request.cookies.get('admin_auth')
    
    if (!authCookie || authCookie.value !== 'true') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Fetch both tables
    const [newsletterResult, contactResult] = await Promise.all([
      supabaseAdmin
        .from('newsletter_subscribers')
        .select('*')
        .order('created_at', { ascending: false }),
      supabaseAdmin
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false })
    ])

    if (newsletterResult.error) throw newsletterResult.error
    if (contactResult.error) throw contactResult.error

    return NextResponse.json({
      newsletter: newsletterResult.data,
      contacts: contactResult.data
    })
  } catch (error) {
    console.error('Admin data fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}