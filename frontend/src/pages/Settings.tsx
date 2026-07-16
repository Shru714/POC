import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/store/themeStore'
import { useToast } from '@/contexts/ToastContext'

export default function Settings() {
  const { isDark, toggleTheme } = useThemeStore()
  const { toast } = useToast()

  // Account settings
  const [name, setName] = useState('Shruti Teli')
  const [email, setEmail] = useState('john@example.com')

  // Notification settings
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [desktopNotifications, setDesktopNotifications] = useState(true)
  const [invoiceStatusUpdates, setInvoiceStatusUpdates] = useState(true)

  // Invoice processing settings
  const [confidenceScore, setConfidenceScore] = useState(80)
  const [autoApproveThreshold, setAutoApproveThreshold] = useState(95)
  const [autoProcessUploads, setAutoProcessUploads] = useState(true)

  const handleUpdateProfile = () => {
    console.log('Update Profile clicked', { name, email })
    toast({
      title: 'Profile Updated',
      description: 'Your profile information has been saved successfully.',
      variant: 'success'
    })
  }

  const handleSaveSettings = () => {
    console.log('Save Settings clicked', { confidenceScore, autoApproveThreshold, autoProcessUploads })
    toast({
      title: 'Settings Saved',
      description: 'Invoice processing settings have been updated.',
      variant: 'success'
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage your application preferences
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>
              Customize how the application looks
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Theme</Label>
              <Select value={isDark ? 'dark' : 'light'} onChange={(e) => {
                const newIsDark = e.target.value === 'dark'
                if (newIsDark !== isDark) toggleTheme()
              }}>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Configure notification preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Email Notifications</Label>
              <input 
                type="checkbox" 
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="h-4 w-4" 
              />
            </div>
            <div className="flex items-center justify-between">
              <Label>Desktop Notifications</Label>
              <input 
                type="checkbox" 
                checked={desktopNotifications}
                onChange={(e) => setDesktopNotifications(e.target.checked)}
                className="h-4 w-4" 
              />
            </div>
            <div className="flex items-center justify-between">
              <Label>Invoice Status Updates</Label>
              <input 
                type="checkbox" 
                checked={invoiceStatusUpdates}
                onChange={(e) => setInvoiceStatusUpdates(e.target.checked)}
                className="h-4 w-4" 
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>
              Manage your account information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input 
                id="name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button onClick={handleUpdateProfile}>Update Profile</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Invoice Processing</CardTitle>
            <CardDescription>
              Configure invoice processing settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="confidence">Minimum Confidence Score (%)</Label>
              <Input 
                id="confidence" 
                type="number" 
                value={confidenceScore}
                onChange={(e) => setConfidenceScore(Number(e.target.value))}
                min="0" 
                max="100" 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="auto-approve">Auto-approve threshold (%)</Label>
              <Input 
                id="auto-approve" 
                type="number" 
                value={autoApproveThreshold}
                onChange={(e) => setAutoApproveThreshold(Number(e.target.value))}
                min="0" 
                max="100" 
              />
            </div>
            <div className="flex items-center justify-between">
              <Label>Auto-process uploads</Label>
              <input 
                type="checkbox" 
                checked={autoProcessUploads}
                onChange={(e) => setAutoProcessUploads(e.target.checked)}
                className="h-4 w-4" 
              />
            </div>
            <Button onClick={handleSaveSettings}>Save Settings</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
