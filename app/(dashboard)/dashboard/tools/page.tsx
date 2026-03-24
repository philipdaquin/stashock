'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Code, FileJson, Database, Calculator, ArrowRight, Link2 } from 'lucide-react'
import Link from 'next/link'

const tools = [
  {
    title: 'JSON Formatter',
    description: 'Format, validate, minify, and analyze JSON data with syntax highlighting and error detection.',
    icon: FileJson,
    href: '/dashboard/tools/json-formatter',
    color: 'bg-yellow-500'
  },
  {
    title: 'Base64 Encoder/Decoder',
    description: 'Encode and decode Base64 strings for data transmission and storage.',
    icon: Code,
    href: '/dashboard/tools/base64',
    color: 'bg-blue-500'
  },
  {
    title: 'URL Encoder/Decoder',
    description: 'Encode special characters in URLs and decode encoded URLs.',
    icon: Link2,
    href: '/dashboard/tools/url-encode',
    color: 'bg-green-500'
  },
  {
    title: 'JWT Decoder',
    description: 'Decode and inspect JSON Web Tokens to view header, payload, and signature.',
    icon: Database,
    href: '/dashboard/tools/jwt-decoder',
    color: 'bg-purple-500'
  },
  {
    title: 'Hash Generator',
    description: 'Generate MD5, SHA-1, SHA-256, and SHA-512 hashes from text.',
    icon: Calculator,
    href: '/dashboard/tools/hash-generator',
    color: 'bg-red-500'
  }
]

export default function ToolsPage() {
  return (
    <div className="container mx-auto py-10 max-w-6xl">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Developer Tools</h1>
          <p className="text-muted-foreground">
            Essential utilities for developers - format, encode, decode, and analyze your data
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} passHref>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className={`p-3 rounded-lg ${tool.color}`}>
                    <tool.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{tool.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {tool.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
