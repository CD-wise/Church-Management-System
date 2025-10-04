"use client"
import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import Link from "next/link"
import { ArrowLeftIcon, CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline"
import toast from "react-hot-toast"

interface SetupStatus {
  userExists: boolean
  isAdmin: boolean
  canLogin: boolean
  error?: string
}

export default function AdminSetup() {
  const [status, setStatus] = useState<SetupStatus | null>(null)
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(false)

  const adminEmail = "benjaminabakah@gmail.com"
  const adminPassword = "admin123"

  const checkStatus = async () => {
    setChecking(true)
    try {
      // Check if user exists in auth.users
      const { data: userData, error: userError } = await supabase
        .from("auth.users")
        .select("id, email")
        .eq("email", adminEmail)
        .maybeSingle()

      if (userError && userError.code !== "PGRST116") {
        throw userError
      }

      const userExists = !!userData

      // Check if user is in admins table
      let isAdmin = false
      if (userExists) {
        const { data: adminData, error: adminError } = await supabase
          .from("admins")
          .select("id")
          .eq("user_id", userData.id)
          .maybeSingle()

        if (adminError && adminError.code !== "PGRST116") {
          throw adminError
        }

        isAdmin = !!adminData
      }

      // Test login capability
      let canLogin = false
      if (userExists && isAdmin) {
        try {
          const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
            email: adminEmail,
            password: adminPassword,
          })

          if (!loginError && loginData.user) {
            canLogin = true
            // Sign out immediately after test
            await supabase.auth.signOut()
          }
        } catch (loginError) {
          console.log("Login test failed:", loginError)
        }
      }

      setStatus({
        userExists,
        isAdmin,
        canLogin,
      })
    } catch (error: any) {
      console.error("Status check error:", error)
      setStatus({
        userExists: false,
        isAdmin: false,
        canLogin: false,
        error: error.message,
      })
    } finally {
      setChecking(false)
    }
  }

  const createAdminUser = async () => {
    setLoading(true)
    try {
      // Step 1: Create user account
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: adminEmail,
        password: adminPassword,
      })

      if (signUpError) {
        if (signUpError.message.includes("already registered")) {
          toast.success("User already exists, proceeding to admin setup...")
        } else {
          throw signUpError
        }
      }

      // Step 2: Get user ID (either from signup or existing user)
      const { data: userData, error: userError } = await supabase
        .from("auth.users")
        .select("id")
        .eq("email", adminEmail)
        .single()

      if (userError) throw userError

      // Step 3: Add to admins table
      const { error: adminError } = await supabase.from("admins").upsert(
        {
          user_id: userData.id,
          email: adminEmail,
        },
        {
          onConflict: "user_id",
        },
      )

      if (adminError) throw adminError

      toast.success("Admin user created successfully!")
      await checkStatus()
    } catch (error: any) {
      console.error("Create admin error:", error)
      toast.error(error.message || "Failed to create admin user")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkStatus()
  }, [])

  const StatusIcon = ({ condition }: { condition: boolean }) => {
    return condition ? (
      <CheckCircleIcon className="h-5 w-5 text-green-500" />
    ) : (
      <XCircleIcon className="h-5 w-5 text-red-500" />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Back to Admin Link */}
        <Link
          href="/admin"
          className="inline-flex items-center text-blue-700 hover:text-blue-800 transition-colors mb-6"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Back to Admin Login
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <img src="/images/cop-image.png" alt="Church Logo" className="h-16 w-16 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Setup</h1>
            <p className="text-gray-600">Configure admin access for the church website</p>
          </div>

          {/* Environment Warning */}
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start">
              <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-yellow-800">Production Setup Recommendation</h3>
                <p className="text-sm text-yellow-700 mt-1">
                  For production environments, it's recommended to create admin users through the Supabase Dashboard
                  instead of this automated setup page.
                </p>
              </div>
            </div>
          </div>

          {/* Admin Credentials */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">Admin Credentials</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>
                <span className="font-medium">Email:</span> {adminEmail}
              </p>
              <p>
                <span className="font-medium">Password:</span> {adminPassword}
              </p>
            </div>
          </div>

          {/* Status Check */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-900">Setup Status</h3>
              <button
                onClick={checkStatus}
                disabled={checking}
                className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
              >
                {checking ? "Checking..." : "Refresh Status"}
              </button>
            </div>

            {status && (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">User account exists</span>
                  <StatusIcon condition={status.userExists} />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Added to admins table</span>
                  <StatusIcon condition={status.isAdmin} />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Can login successfully</span>
                  <StatusIcon condition={status.canLogin} />
                </div>

                {status.error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-700">Error: {status.error}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="space-y-4">
            {status && !status.canLogin && (
              <button
                onClick={createAdminUser}
                disabled={loading}
                className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Creating Admin User..." : "Create Admin User"}
              </button>
            )}

            {status && status.canLogin && (
              <div className="text-center">
                <div className="inline-flex items-center px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-green-700 font-medium">Admin setup complete!</span>
                </div>
                <div className="mt-4">
                  <Link
                    href="/admin"
                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Go to Admin Login
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Production Instructions */}
          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">Production Setup Instructions</h3>
            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
              <li>Go to your Supabase Dashboard</li>
              <li>Navigate to Authentication → Users</li>
              <li>Click "Add User" and create the admin account</li>
              <li>Run the SQL script to add the user to the admins table</li>
              <li>Test login at /admin</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
