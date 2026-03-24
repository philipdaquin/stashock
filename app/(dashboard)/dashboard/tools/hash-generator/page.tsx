'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Simple hash functions implementation (MD5, SHA-1, SHA-256, SHA-512)
// Using Web Crypto API where available

async function generateHash(text: string, algorithm: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(text)
  const hashBuffer = await crypto.subtle.digest(algorithm, data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

export default function HashGeneratorPage() {
  const [input, setInput] = useState('')
  const [hashes, setHashes] = useState<{
    md5: string
    sha1: string
    sha256: string
    sha512: string
  } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  const generateHashes = async () => {
    if (!input) return
    
    try {
      setError(null)
      const [sha1, sha256, sha512] = await Promise.all([
        generateHash(input, 'SHA-1'),
        generateHash(input, 'SHA-256'),
        generateHash(input, 'SHA-512')
      ])
      
      // MD5 not supported in Web Crypto, use simple implementation
      const md5 = await md5Hash(input)
      
      setHashes({ md5, sha1, sha256, sha512 })
    } catch (e) {
      setError('Failed to generate hashes')
    }
  }

  const copyToClipboard = async (text: string, type: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  const clearAll = () => {
    setInput('')
    setHashes(null)
    setError(null)
  }

  return (
    <div className="container mx-auto py-10 max-w-6xl">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Hash Generator</h1>
          <p className="text-muted-foreground">
            Generate MD5, SHA-1, SHA-256, and SHA-512 hashes from text
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Input Text</CardTitle>
            <CardDescription>Enter text to generate hashes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Enter text to hash..."
              className="min-h-[150px] font-mono text-sm"
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                setHashes(null)
              }}
            />
            <div className="flex gap-2">
              <Button onClick={generateHashes}>Generate Hashes</Button>
              <Button variant="outline" onClick={clearAll}>Clear</Button>
            </div>
          </CardContent>
        </Card>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {hashes && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>MD5</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard(hashes.md5, 'md5')}
                >
                  {copied === 'md5' ? 'Copied!' : 'Copy'}
                </Button>
              </CardHeader>
              <CardContent>
                <Textarea
                  className="font-mono text-sm bg-muted"
                  value={hashes.md5}
                  readOnly
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>SHA-1</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard(hashes.sha1, 'sha1')}
                >
                  {copied === 'sha1' ? 'Copied!' : 'Copy'}
                </Button>
              </CardHeader>
              <CardContent>
                <Textarea
                  className="font-mono text-sm bg-muted"
                  value={hashes.sha1}
                  readOnly
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>SHA-256</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard(hashes.sha256, 'sha256')}
                >
                  {copied === 'sha256' ? 'Copied!' : 'Copy'}
                </Button>
              </CardHeader>
              <CardContent>
                <Textarea
                  className="font-mono text-sm bg-muted"
                  value={hashes.sha256}
                  readOnly
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>SHA-512</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard(hashes.sha512, 'sha512')}
                >
                  {copied === 'sha512' ? 'Copied!' : 'Copy'}
                </Button>
              </CardHeader>
              <CardContent>
                <Textarea
                  className="font-mono text-sm bg-muted"
                  value={hashes.sha512}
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

// Simple MD5 implementation
async function md5Hash(str: string): Promise<string> {
  // Use a simple async-compatible MD5 implementation
  const rotateLeft = (value: number, shift: number): number => {
    return (value << shift) | (value >>> (32 - shift))
  }

  const addUnsigned = (x: number, y: number): number => {
    const result = (x & 0x7fffffff) + (y & 0x7fffffff)
    if (x & 0x80000000) {
      if (y & 0x80000000) {
        return result ^ 0x80000000 ^ 0x80000000
      } else {
        return result ^ 0x80000000
      }
    } else {
      if (y & 0x80000000) {
        return result ^ 0x80000000
      } else {
        return result
      }
    }
  }

  const F = (x: number, y: number, z: number): number => (x & y) | (~x & z)
  const G = (x: number, y: number, z: number): number => (x & z) | (y & ~z)
  const H = (x: number, y: number, z: number): number => x ^ y ^ z
  const I = (x: number, y: number, z: number): number => y ^ (x | ~z)

  const FF = (a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number => {
    a = addUnsigned(a, addUnsigned(addUnsigned(F(b, c, d), x), ac))
    return addUnsigned(rotateLeft(a, s), b)
  }

  const GG = (a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number => {
    a = addUnsigned(a, addUnsigned(addUnsigned(G(b, c, d), x), ac))
    return addUnsigned(rotateLeft(a, s), b)
  }

  const HH = (a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number => {
    a = addUnsigned(a, addUnsigned(addUnsigned(H(b, c, d), x), ac))
    return addUnsigned(rotateLeft(a, s), b)
  }

  const II = (a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number => {
    a = addUnsigned(a, addUnsigned(addUnsigned(I(b, c, d), x), ac))
    return addUnsigned(rotateLeft(a, s), b)
  }

  const convertToWordArray = (str: string): number[] => {
    const lWord: number[] = []
    let lByteCount = str.length * 8
    let lBytePosition = 0
    let lWordCount = 0

    while (lByteCount >= 8) {
      const byte = str.charCodeAt(lBytePosition >> 3)
      const bytePos = (lBytePosition % 8) * 4
      let word = (str.charCodeAt(lBytePosition / 8 | 0) & 0xff) << bytePos
      word |= (str.charCodeAt((lBytePosition + 1) / 8 | 0) & 0xff) << (bytePos + 8)
      word |= (str.charCodeAt((lBytePosition + 2) / 8 | 0) & 0xff) << (bytePos + 16)
      word |= (str.charCodeAt((lBytePosition + 3) / 8 | 0) & 0xff) << (bytePos + 24)
      word |= (str.charCodeAt((lBytePosition + 4) / 8 | 0) & 0xff) << (bytePos + 32)
      word |= (str.charCodeAt((lBytePosition + 5) / 8 | 0) & 0xff) << (bytePos + 40)
      word |= (str.charCodeAt((lBytePosition + 6) / 8 | 0) & 0xff) << (bytePos + 48)
      word |= (str.charCodeAt((lBytePosition + 7) / 8 | 0) & 0xff) << (bytePos + 56)
      
      lWord[lWordCount++] = word
      lBytePosition += 8
      lByteCount -= 8
    }

    if (lByteCount > 0) {
      let word = str.charCodeAt(lBytePosition / 8 | 0) & 0xff
      const bytePos = (lBytePosition % 8) * 4
      word = (word << bytePos) & 0xffffffff

      for (let i = 0; i < 8 - 1; i++) {
        word = (word | (str.charCodeAt(lBytePosition / 8 + 1) & 0xff) << (bytePos + (i + 1) * 8)) & 0xffffffff
      }

      lWord[lWordCount++] = word
    }

    return lWord
  }

  const wordToHex = (value: number): string => {
    let hex = ''
    for (let i = 0; i <= 3; i++) {
      const byte = (value >>> (i * 8)) & 0xff
      hex += ('0' + byte.toString(16)).slice(-2)
    }
    return hex
  }

  const x = convertToWordArray(str)
  let a = 0x67452301
  let b = 0xefcdab89
  let c = 0x98badcfe
  let d = 0x10325476

  const S11 = 7, S12 = 12, S13 = 17, S14 = 22
  const S21 = 5, S22 = 9, S23 = 14, S24 = 20
  const S31 = 4, S32 = 11, S33 = 16, S34 = 23
  const S41 = 6, S42 = 10, S43 = 15, S44 = 21

  for (let k = 0; k < x.length; k += 16) {
    const AA = a, BB = b, CC = c, DD = d

    a = FF(a, b, c, d, x[k + 0], S11, 0xd76aa478)
    d = FF(d, a, b, c, x[k + 1], S12, 0xe8c7b756)
    c = FF(c, d, a, b, x[k + 2], S13, 0x242070db)
    b = FF(b, c, d, a, x[k + 3], S14, 0xc1bdceee)
    a = FF(a, b, c, d, x[k + 4], S11, 0xf57c0faf)
    d = FF(d, a, b, c, x[k + 5], S12, 0x4787c62a)
    c = FF(c, d, a, b, x[k + 6], S13, 0xa8304613)
    b = FF(b, c, d, a, x[k + 7], S14, 0xfd469501)
    a = FF(a, b, c, d, x[k + 8], S11, 0x698098d8)
    d = FF(d, a, b, c, x[k + 9], S12, 0x8b44f7af)
    c = FF(c, d, a, b, x[k + 10], S13, 0xffff5bb1)
    b = FF(b, c, d, a, x[k + 11], S14, 0x895cd7be)
    a = FF(a, b, c, d, x[k + 12], S11, 0x6b901122)
    d = FF(d, a, b, c, x[k + 13], S12, 0xfd987193)
    c = FF(c, d, a, b, x[k + 14], S13, 0xa679438e)
    b = FF(b, c, d, a, x[k + 15], S14, 0x49b40821)

    a = GG(a, b, c, d, x[k + 1], S21, 0xf61e2562)
    d = GG(d, a, b, c, x[k + 6], S22, 0xc040b340)
    c = GG(c, d, a, b, x[k + 11], S23, 0x265e5a51)
    b = GG(b, c, d, a, x[k + 0], S24, 0xe9b6c7aa)
    a = GG(a, b, c, d, x[k + 5], S21, 0xd62f105d)
    d = GG(d, a, b, c, x[k + 10], S22, 0x2441453)
    c = GG(c, d, a, b, x[k + 15], S23, 0xd8a1e681)
    b = GG(b, c, d, a, x[k + 4], S24, 0xe7d3fbc8)
    a = GG(a, b, c, d, x[k + 9], S21, 0x21e1cde6)
    d = GG(d, a, b, c, x[k + 14], S22, 0xc33707d6)
    c = GG(c, d, a, b, x[k + 3], S23, 0xf4d50d87)
    b = GG(b, c, d, a, x[k + 8], S24, 0x455a14ed)
    a = GG(a, b, c, d, x[k + 13], S21, 0xa9e3e905)
    d = GG(d, a, b, c, x[k + 2], S22, 0xfcefa3f8)
    c = GG(c, d, a, b, x[k + 7], S23, 0x676f02d9)
    b = GG(b, c, d, a, x[k + 12], S24, 0x8d2a4c8a)

    a = HH(a, b, c, d, x[k + 5], S31, 0xfffa3942)
    d = HH(d, a, b, c, x[k + 8], S32, 0x8771f681)
    c = HH(c, d, a, b, x[k + 11], S33, 0x6d9d6122)
    b = HH(b, c, d, a, x[k + 14], S34, 0xfde5380c)
    a = HH(a, b, c, d, x[k + 1], S31, 0xa4beea44)
    d = HH(d, a, b, c, x[k + 4], S32, 0x4bdecfa9)
    c = HH(c, d, a, b, x[k + 7], S33, 0xf6bb4b60)
    b = HH(b, c, d, a, x[k + 10], S34, 0xbebfbc70)
    a = HH(a, b, c, d, x[k + 13], S31, 0x289b7ec6)
    d = HH(d, a, b, c, x[k + 0], S32, 0xeaa127fa)
    c = HH(c, d, a, b, x[k + 3], S33, 0xd4ef3085)
    b = HH(b, c, d, a, x[k + 6], S34, 0x4881d05)
    a = HH(a, b, c, d, x[k + 9], S31, 0xd9d4d039)
    d = HH(d, a, b, c, x[k + 12], S32, 0xe6db99e5)
    c = HH(c, d, a, b, x[k + 15], S33, 0x1fa27cf8)
    b = HH(b, c, d, a, x[k + 2], S34, 0xc4ac5665)

    a = II(a, b, c, d, x[k + 0], S41, 0xf4292244)
    d = II(d, a, b, c, x[k + 7], S42, 0x432aff97)
    c = II(c, d, a, b, x[k + 14], S43, 0xab9423a7)
    b = II(b, c, d, a, x[k + 5], S44, 0xfc93a039)
    a = II(a, b, c, d, x[k + 12], S41, 0x655b59c3)
    d = II(d, a, b, c, x[k + 3], S42, 0x8f0ccc92)
    c = II(c, d, a, b, x[k + 10], S43, 0xffeff47d)
    b = II(b, c, d, a, x[k + 1], S44, 0x85845dd1)
    a = II(a, b, c, d, x[k + 8], S41, 0x6fa87e4f)
    d = II(d, a, b, c, x[k + 15], S42, 0xfe2ce6e0)
    c = II(c, d, a, b, x[k + 6], S43, 0xa3014314)
    b = II(b, c, d, a, x[k + 13], S44, 0x4e0811a1)
    a = II(a, b, c, d, x[k + 4], S41, 0xf7537e82)
    d = II(d, a, b, c, x[k + 11], S42, 0xbd3af235)
    c = II(c, d, a, b, x[k + 2], S43, 0x2ad7d2bb)
    b = II(b, c, d, a, x[k + 9], S44, 0xeb86d391)

    a = addUnsigned(a, AA)
    b = addUnsigned(b, BB)
    c = addUnsigned(c, CC)
    d = addUnsigned(d, DD)
  }

  return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase()
}
