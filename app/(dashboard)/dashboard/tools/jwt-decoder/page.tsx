'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

type JwtPart = {
  data: unknown
  json: string
}

export default function JwtDecoderPage() {
  const [input, setInput] = useState('')
  const [header, setHeader] = useState<JwtPart | null>(null)
  const [payload, setPayload] = useState<JwtPart | null>(null)
  const [signature, setSignature] = useState('')
  const [error, setError] = useState<string | null>(null)

  const decodeJwt = () => {
    try {
      setError(null)
      const parts = input.trim().split('.')
      
      if (parts.length !== 3) {
        setError('Invalid JWT format: Expected 3 parts separated by dots')
        return
      }

      const decodeBase64Url = (str: string): string => {
        // Replace URL-safe characters
        let base64 = str.replace(/-/g, '+').replace(/_/g, '/')
        // Add padding if needed
        const padding = base64.length % 4
        if (padding) {
          base64 += '='.repeat(4 - padding)
        }
        return atob(base64)
      }

      const headerJson = decodeBase64Url(parts[0])
      const payloadJson = decodeBase64Url(parts[1])

      setHeader({
        data: JSON.parse(headerJson),
        json: JSON.stringify(JSON.parse(headerJson), null, 2)
      })

      setPayload({
        data: JSON.parse(payloadJson),
        json: JSON.stringify(JSON.parse(payloadJson), null, 2)
      })

      setSignature(parts[2])
    } catch (e) {
      setError('Failed to decode JWT: Invalid token format')
      setHeader(null)
      setPayload(null)
      setSignature('')
    }
  }

  const formatExpiry = (exp: number): string => {
    const date = new Date(exp * 1000)
    const now = new Date()
    const isExpired = date < now
    
    return `${date.toLocaleString()} (${isExpired ? 'expired' : 'valid'})`
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const clearAll = () => {
    setInput('')
    setHeader(null)
    setPayload(null)
    setSignature('')
    setError(null)
  }

  return (
    <div className="container mx-auto py-10 max-w-6xl">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">JWT Decoder</h1>
          <p className="text-muted-foreground">
            Decode and inspect JSON Web Tokens to view header, payload, and signature
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Enter JWT Token</CardTitle>
            <CardDescription>Paste your JWT token below to decode it</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
              className="min-h-[150px] font-mono text-sm"
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                setHeader(null)
                setPayload(null)
                setSignature('')
              }}
            />
            <div className="flex gap-2">
              <Button onClick={decodeJwt}>Decode Token</Button>
              <Button variant="outline" onClick={clearAll}>Clear</Button>
            </div>
          </CardContent>
        </Card>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {header && payload && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Header</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard(header.json)}
                >
                  Copy
                </Button>
              </CardHeader>
              <CardContent>
                <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                  {header.json}
                </pre>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Payload</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard(payload.json)}
                >
                  Copy
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {payload.data && typeof payload.data === 'object' && 'exp' in payload.data ? (
                    <Badge variant={new Date((payload.data.exp as number) * 1000) < new Date() ? 'destructive' : 'default'}>
                      {`Expires: ${formatExpiry(payload.data.exp as number)}`}
                    </Badge>
                  ) : null}
                  {payload.data && typeof payload.data === 'object' && 'iat' in payload.data ? (
                    <Badge variant="outline">
                      {`Issued: ${new Date((payload.data.iat as number) * 1000).toLocaleString()}`}
                    </Badge>
                  ) : null}
                </div>
                <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                  {payload.json}
                </pre>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Signature</CardTitle>
                <CardDescription>Cryptographic signature (not verified)</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  className="font-mono text-sm bg-muted"
                  value={signature}
                  readOnly
                />
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
