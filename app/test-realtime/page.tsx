'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function TestRealtimePage() {
  const [connectionStatus, setConnectionStatus] = useState<string>('connecting')
  const [events, setEvents] = useState<string[]>([])
  const [testWorkerCount, setTestWorkerCount] = useState(0)
  const supabase = createClient()

  useEffect(() => {
    console.log('🔌 Setting up real-time subscription test...')
    
    const channel = supabase
      .channel('realtime_test_channel')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'workers'
      }, (payload) => {
        const timestamp = new Date().toLocaleTimeString()
        const eventType = payload.eventType
        console.log('✅ REAL-TIME EVENT RECEIVED:', eventType, payload)
        
        setEvents(prev => [
          `${timestamp} - ${eventType} event on workers table`,
          ...prev.slice(0, 9)
        ])
      })
      .subscribe((status) => {
        console.log('📡 Subscription status:', status)
        setConnectionStatus(status)
        
        if (status === 'SUBSCRIBED') {
          setEvents(prev => [
            `${new Date().toLocaleTimeString()} - Real-time connected! ✅`,
            ...prev
          ])
        } else if (status === 'CHANNEL_ERROR') {
          setEvents(prev => [
            `${new Date().toLocaleTimeString()} - ❌ Real-time error - Check if replication is enabled!`,
            ...prev
          ])
        }
      })

    loadWorkerCount()

    return () => {
      console.log('🔌 Cleaning up subscription')
      supabase.removeChannel(channel)
    }
  }, [])

  const loadWorkerCount = async () => {
    const { count } = await supabase
      .from('workers')
      .select('*', { count: 'exact', head: true })
    setTestWorkerCount(count || 0)
  }

  const addTestWorker = async () => {
    const testName = `Test Worker ${Date.now()}`
    console.log('➕ Adding test worker:', testName)
    
    const { error } = await supabase
      .from('workers')
      .insert({ name: testName })
    
    if (error) {
      console.error('❌ Error adding worker:', error)
      setEvents(prev => [
        `${new Date().toLocaleTimeString()} - Error: ${error.message}`,
        ...prev.slice(0, 9)
      ])
    } else {
      console.log('✅ Test worker added')
      await loadWorkerCount()
    }
  }

  const getStatusColor = () => {
    if (connectionStatus === 'SUBSCRIBED') return 'bg-green-500'
    if (connectionStatus === 'CHANNEL_ERROR') return 'bg-red-500'
    return 'bg-yellow-500'
  }

  const getStatusText = () => {
    if (connectionStatus === 'SUBSCRIBED') return 'Real-time Connected ✅'
    if (connectionStatus === 'CHANNEL_ERROR') return 'Real-time Error ❌'
    return 'Connecting...'
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">Real-Time Test Page</h1>
          <p className="text-muted-foreground">
            This page tests if Supabase real-time is working correctly
          </p>
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Connection Status</h2>
            <Badge variant={connectionStatus === 'SUBSCRIBED' ? 'default' : 'destructive'}>
              <span className={`inline-block w-2 h-2 rounded-full mr-2 ${getStatusColor()} ${
                connectionStatus === 'SUBSCRIBED' ? 'animate-pulse' : ''
              }`} />
              {getStatusText()}
            </Badge>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                Workers in database: <span className="font-bold">{testWorkerCount}</span>
              </p>
              <Button onClick={addTestWorker}>
                Add Test Worker
              </Button>
            </div>

            {connectionStatus !== 'SUBSCRIBED' && (
              <div className="p-4 bg-destructive/10 border border-destructive rounded-lg">
                <h3 className="font-bold text-destructive mb-2">❌ Real-time NOT enabled!</h3>
                <p className="text-sm mb-3">To fix this:</p>
                <ol className="text-sm space-y-1 list-decimal list-inside">
                  <li>Go to your Supabase dashboard</li>
                  <li>Navigate to: <strong>Database → Replication</strong></li>
                  <li>Find the <strong>workers</strong> table</li>
                  <li>Toggle the switch to <strong>ON</strong></li>
                  <li>Do the same for <strong>break_requests</strong> and <strong>break_history</strong></li>
                  <li>Refresh this page</li>
                </ol>
              </div>
            )}

            {connectionStatus === 'SUBSCRIBED' && (
              <div className="p-4 bg-green-500/10 border border-green-500 rounded-lg">
                <h3 className="font-bold text-green-600 dark:text-green-400 mb-2">
                  ✅ Real-time is working!
                </h3>
                <p className="text-sm">
                  Click "Add Test Worker" and you should see an event appear below instantly
                </p>
              </div>
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">Real-Time Events Log</h2>
          <div className="space-y-2">
            {events.length === 0 ? (
              <p className="text-muted-foreground text-sm">
                No events yet. Add a test worker to see real-time updates!
              </p>
            ) : (
              events.map((event, i) => (
                <div
                  key={i}
                  className="p-2 bg-muted rounded text-sm font-mono"
                >
                  {event}
                </div>
              ))
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">Instructions</h2>
          <div className="space-y-3 text-sm">
            <div>
              <h3 className="font-bold mb-1">1. Enable Real-time Replication</h3>
              <p className="text-muted-foreground">
                In Supabase: Database → Replication → Enable for workers, break_requests, break_history
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-1">2. Test Real-time</h3>
              <p className="text-muted-foreground">
                Open this page in two browser tabs. Click "Add Test Worker" in one tab.
                You should see the event appear in BOTH tabs instantly!
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-1">3. What Success Looks Like</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Status badge shows "Real-time Connected ✅"</li>
                <li>Green pulsing dot next to status</li>
                <li>Events appear immediately when adding workers</li>
                <li>Worker count updates automatically</li>
              </ul>
            </div>
          </div>
        </Card>

        <div className="text-center">
          <Button variant="outline" onClick={() => window.location.href = '/'}>
            ← Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}
