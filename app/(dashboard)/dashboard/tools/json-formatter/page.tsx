'use client'


import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

type JsonError = {
  message: string
  line?: number
  column?: number
}

export default function JsonFormatterPage() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState<JsonError | null>(null)
  const [stats, setStats] = useState<{
    keys: number
    depth: number
    size: number
    type: string
  } | null>(null)

  const validateJson = (json: string): boolean => {
    try {
      JSON.parse(json)
      setError(null)
      return true
    } catch (e: unknown) {
      const err = e as SyntaxError
      const match = err.message.match(/position (\d+)/)
      let line = 1
      let column = 1
      
      if (match) {
        const pos = parseInt(match[1])
        const lines = json.substring(0, pos).split('\n')
        line = lines.length
        column = lines[lines.length - 1].length + 1
      }
      
      setError({
        message: err.message,
        line,
        column
      })
      return false
    }
  }

  const analyzeJson = (obj: unknown, depth = 0): void => {
    const analyze = (o: unknown, d: number): void => {
      if (Array.isArray(o)) {
        setStats(prev => prev ? {
          ...prev,
          keys: (prev.keys || 0) + o.length,
          depth: Math.max(prev.depth, d),
          type: 'array'
        } : { keys: o.length, depth: d, size: input.length, type: 'array' })
        o.forEach(item => analyze(item, d + 1))
      } else if (o && typeof o === 'object') {
        const keys = Object.keys(o).length
        setStats(prev => prev ? {
          ...prev,
          keys: (prev.keys || 0) + keys,
          depth: Math.max(prev.depth, d),
          type: 'object'
        } : { keys, depth: d, size: input.length, type: 'object' })
        Object.values(o).forEach(val => analyze(val, d + 1))
      } else {
        setStats(prev => prev ? { ...prev, size: input.length } : { keys: 0, depth: d, size: input.length, type: typeof o })
      }
    }
    analyze(obj, depth)
  }

  const formatJson = () => {
    if (!input.trim()) return
    
    if (validateJson(input)) {
      try {
        const parsed = JSON.parse(input)
        const formatted = JSON.stringify(parsed, null, 2)
        setOutput(formatted)
        analyzeJson(parsed)
      } catch {
        // Already handled by validateJson
      }
    }
  }

  const minifyJson = () => {
    if (!input.trim()) return
    
    if (validateJson(input)) {
      try {
        const parsed = JSON.parse(input)
        const minified = JSON.stringify(parsed)
        setOutput(minified)
        analyzeJson(parsed)
      } catch {
        // Already handled by validateJson
      }
    }
  }

  const sortKeys = () => {
    if (!input.trim()) return
    
    if (validateJson(input)) {
      try {
        const parsed = JSON.parse(input)
        const sortObject = (obj: unknown): unknown => {
          if (Array.isArray(obj)) {
            return obj.map(sortObject)
          }
          if (obj && typeof obj === 'object') {
            return Object.keys(obj as object)
              .sort()
              .reduce((sorted, key) => {
                sorted[key] = sortObject((obj as Record<string, unknown>)[key])
                return sorted
              }, {} as Record<string, unknown>)
          }
          return obj
        }
        const sorted = sortObject(parsed)
        setOutput(JSON.stringify(sorted, null, 2))
        analyzeJson(sorted)
      } catch {
        // Already handled by validateJson
      }
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output)
  }

  const clearAll = () => {
    setInput('')
    setOutput('')
    setError(null)
    setStats(null)
  }

  return (
    <div className="container mx-auto py-10 max-w-6xl">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">JSON Formatter</h1>
          <p className="text-muted-foreground">
            Format, validate, minify, and analyze JSON data
          </p>
        </div>

        <Tabs defaultValue="formatter" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="formatter">Format</TabsTrigger>
            <TabsTrigger value="minify">Minify</TabsTrigger>
            <TabsTrigger value="sort">Sort Keys</TabsTrigger>
            <TabsTrigger value="stats">Stats</TabsTrigger>
          </TabsList>

          <TabsContent value="formatter" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Input JSON</CardTitle>
                  <CardDescription>Paste your JSON here</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder='{"example": "json"}'
                    className="min-h-[400px] font-mono text-sm"
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value)
                      setOutput('')
                      setStats(null)
                    }}
                  />
                  {error && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                      <p className="text-red-600 text-sm font-medium">Invalid JSON</p>
                      <p className="text-red-500 text-sm">{error.message}</p>
                      {error.line && (
                        <p className="text-red-400 text-xs mt-1">
                          Line {error.line}, Column {error.column}
                        </p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Output</CardTitle>
                    <CardDescription>Formatted result</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={formatJson}>
                      Format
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
                    className="min-h-[400px] font-mono text-sm"
                    value={output}
                    readOnly
                    placeholder="Formatted JSON will appear here..."
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="minify" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Input JSON</CardTitle>
                  <CardDescription>Paste your JSON here</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder='{"example": "json"}'
                    className="min-h-[400px] font-mono text-sm"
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
                    <CardTitle>Minified Output</CardTitle>
                    <CardDescription>Compressed JSON (no whitespace)</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={minifyJson}>
                      Minify
                    </Button>
                    <Button variant="outline" size="sm" onClick={copyToClipboard} disabled={!output}>
                      Copy
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Textarea
                    className="min-h-[400px] font-mono text-sm"
                    value={output}
                    readOnly
                    placeholder="Minified JSON will appear here..."
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sort" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Sort JSON Keys</CardTitle>
                <CardDescription>Alphabetically sort all keys in your JSON object</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder='{"zebra": 1, "apple": 2, "mango": 3}'
                  className="min-h-[200px] font-mono text-sm"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value)
                    setOutput('')
                  }}
                />
                <div className="flex gap-2">
                  <Button onClick={sortKeys}>Sort Keys</Button>
                  <Button variant="outline" onClick={copyToClipboard} disabled={!output}>
                    Copy Result
                  </Button>
                </div>
                {output && (
                  <Textarea
                    className="min-h-[200px] font-mono text-sm mt-4"
                    value={output}
                    readOnly
                  />
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="stats" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>JSON Statistics</CardTitle>
                <CardDescription>Analyze your JSON structure</CardDescription>
              </CardHeader>
              <CardContent>
                {stats && input.trim() && validateJson(input) ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 bg-muted rounded-lg">
                      <Label className="text-muted-foreground">Type</Label>
                      <p className="text-2xl font-bold capitalize">{stats.type}</p>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <Label className="text-muted-foreground">Total Keys</Label>
                      <p className="text-2xl font-bold">{stats.keys}</p>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <Label className="text-muted-foreground">Max Depth</Label>
                      <p className="text-2xl font-bold">{stats.depth}</p>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <Label className="text-muted-foreground">Size</Label>
                      <p className="text-2xl font-bold">{stats.size.toLocaleString()} bytes</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    Enter valid JSON to see statistics
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
