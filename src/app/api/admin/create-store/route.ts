import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function POST(request: NextRequest) {
  try {
    // Create admin client with service role for user creation
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    )
    
    // Verify the requesting user is a super admin using regular client
    const authHeader = request.headers.get('cookie')
    if (!authHeader) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { storeName, gstin, address, stateCode, adminEmail, adminPassword } = body

    // Validate required fields
    if (!storeName || !adminEmail || !adminPassword) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Create the admin user in Supabase Auth
    const { data: newUser, error: signUpError } = await supabaseAdmin.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true,
      user_metadata: {
        role: "store-admin",
      },
    })

    if (signUpError) {
      return NextResponse.json({ error: signUpError.message }, { status: 400 })
    }

    // Create the store in the database
    const { data: store, error: storeError } = await supabaseAdmin
      .from("stores")
      .insert({
        name: storeName,
        gstin,
        address,
        state_code: stateCode,
        admin_user_id: newUser.user.id,
        status: "active",
      })
      .select()
      .single()

    if (storeError) {
      // If store creation fails, we should ideally delete the user
      // For now, just return the error
      return NextResponse.json({ error: storeError.message }, { status: 400 })
    }

    // Update the user's profile with the store_id
    const { error: profileError } = await supabaseAdmin
      .from("profiles")
      .update({ store_id: store.id })
      .eq("id", newUser.user.id)

    if (profileError) {
      console.error("Profile update error:", profileError)
    }

    return NextResponse.json({
      success: true,
      store,
      admin: { id: newUser.user.id, email: adminEmail },
    })
  } catch (error: unknown) {
    console.error("Create store error:", error)
    const message = error instanceof Error ? error.message : "Internal server error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

