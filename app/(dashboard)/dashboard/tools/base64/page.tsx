'use client'


import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'

export default function Base64Page() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState<string | null>(null)

  const encodeBase64 = () => {
    try {
      setError(null)
      const encoded = btoa(input)
      setOutput(encoded)
    } catch (e) {
      setError('Failed to encode: Input contains characters that cannot be encoded')
    }
  }

  const decodeBase64 = () => {
    try {
      setError(null)
      const decoded = atob(input)
      setOutput(decoded)
    } catch (e) {
      setError('Failed to decode: Input is not valid Base64')
    }
  }

  const encodeFileBase64 = async () => {
    try {
      setError(null)
      const blob = new Blob([input])
      const reader = new FileReader()
      reader.onload = () => {
        const result = reader.result as string
        setOutput(result.split(',')[1])
      }
      reader.readAsDataURL(blob)
    } catch (e) {
      setError('Failed to encode file')
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output)
  }

  const clearAll = () => {
    setInput('')
    setOutput('')
    setError(null)
  }

  return (
    <div className="container mx-auto py-10 max-w-6xl">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Base64 Encoder/Decoder</h1>
          <p className="text-muted-foreground">
            Encode and decode Base64 strings for data transmission and storage
          </p>
        </div>

        <Tabs defaultValue="encode" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="encode">Encode</TabsTrigger>
            <TabsTrigger value="decode">Decode</TabsTrigger>
          </TabsList>

          <TabsContent value="encode" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Input</CardTitle>
                  <CardDescription>Enter text to encode</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Enter text to encode..."
                    className="min-h-[300px] font-mono text-sm"
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value)
                      setOutput('')
                    }}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Encoded Output</CardTitle>
                    <CardDescription>Base64 encoded result</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={encodeBase64}>
                      Encode
                    </Button>
                    <Button variant="outline" size="sm" onClick={copyToClipboard} disabled={!output}>
                      Copy
                    </Button>
                    <Button variant="ghost" size="sm" onClick={clearAll}>
                      Clear
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Textarea
                    className="min-h-[300px] font-mono text-sm"
                    value={output}
                    readOnly
                    placeholder="Encoded result will appear here..."
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="decode" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Input</CardTitle>
                  <CardDescription>Enter Base64 to decode</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Enter Base64 string..."
                    className="min-h-[300px] font-mono text-sm"
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value)
                      setOutput('')
                    }}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Decoded Output</CardTitle>
                    <CardDescription>Decoded text result</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={decodeBase64}>
                      Decode
                    </Button>
                    <Button variant="outline" size="sm" onClick={copyToClipboard} disabled={!output}>
                      Copy
                    </Button>
                    <Button variant="ghost" size="sm" onClick={clearAll}>
                      Clear
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Textarea
                    className="min-h-[300px] font-mono text-sm"
                    value={output}
                    readOnly
                    placeholder="Decoded result will appear here..."
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}
      </div>
    </div>
  )
}
