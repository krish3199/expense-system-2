'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/components/auth-provider'
import { useToast } from '@/hooks/use-toast'

export default function LoginPage() {
  const [email, setEmail] = useState('admin@demo.com') // Pre-filled for demo
  const [password, setPassword] = useState('admin123') // Pre-filled for demo
  const [loading, setLoading] = useState(false)
  const { login, user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      router.push('/dashboard')
    }
  }, [user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      console.log('Form submitted with:', { email, password })
      
      const success = await login(email, password)
      
      if (success) {
        toast({
          title: "Login successful",
          description: "Welcome back!",
        })
        router.push('/dashboard')
      } else {
        toast({
          title: "Login failed", 
          description: "Invalid email or password. Please check your credentials.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error('Form submit error:', error)
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const fillAdminCredentials = () => {
    setEmail('admin@demo.com')
    setPassword('admin123')
  }

  const fillEmployeeCredentials = () => {
    setEmail('employee@demo.com')
    setPassword('emp123')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Login</CardTitle>
          <CardDescription className="text-center">
            Enter your credentials to access the expense management system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </form>
          
          <div className="mt-6 space-y-3">
            <div className="text-sm text-center text-gray-600 dark:text-gray-400">
              <p className="font-medium mb-2">Demo Credentials:</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={fillAdminCredentials}
                type="button"
              >
                Use Admin
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={fillEmployeeCredentials}
                type="button"
              >
                Use Employee
              </Button>
            </div>
            
            <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
              <p><strong>Admin:</strong> admin@demo.com / admin123</p>
              <p><strong>Employee:</strong> employee@demo.com / emp123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
