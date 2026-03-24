'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function UrlEncodePage() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')

  const encodeUrl = () => {
    try {
      const encoded = encodeURIComponent(input)
      setOutput(encoded)
    } catch (e) {
      setOutput('Error encoding URL')
    }
  }

  const decodeUrl = () => {
    try {
      const decoded = decodeURIComponent(input)
      setOutput(decoded)
    } catch (e) {
      setOutput('Error decoding URL')
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output)
  }

  const clearAll = () => {
    setInput('')
    setOutput('')
  }

  return (
    <div className="container mx-auto py-10 max-w-6xl">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">URL Encoder/Decoder</h1>
          <p className="text-muted-foreground">
            Encode special characters in URLs and decode encoded URLs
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
                  <CardDescription>Enter URL or text to encode</CardDescription>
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
                    <CardDescription>URL encoded result</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={encodeUrl}>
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
                  <CardDescription>Enter encoded URL to decode</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Enter encoded URL..."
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
                    <CardDescription>Decoded URL result</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={decodeUrl}>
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
      </div>
    </div>
  )
}
