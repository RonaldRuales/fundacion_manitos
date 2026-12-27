param(
  [int]$Port = 4173,
  [string]$Root = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = 'Stop'
$prefix = "http://127.0.0.1:$Port/"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()

$mimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.webmanifest' = 'application/manifest+json; charset=utf-8'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.png'  = 'image/png'
  '.svg'  = 'image/svg+xml'
  '.mp4'  = 'video/mp4'
  '.pdf'  = 'application/pdf'
  '.md'   = 'text/markdown; charset=utf-8'
}

Write-Host "Serving $Root at $prefix (Ctrl+C to stop)"

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    $relPath = [Uri]::UnescapeDataString($request.Url.AbsolutePath.TrimStart('/'))
    if ([string]::IsNullOrWhiteSpace($relPath)) { $relPath = 'index.html' }

    $safeRel = $relPath -replace '/', '\'
    $fullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $safeRel))
    $rootFull = [System.IO.Path]::GetFullPath($Root)

    # ISO 27001 / Security: prevent path traversal outside root
    if (-not $fullPath.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
      $response.StatusCode = 403
      $response.Close()
      continue
    }

    if ((Test-Path $fullPath -PathType Leaf)) {
      $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
      $contentType = $mimeTypes[$ext]
      if (-not $contentType) { $contentType = 'application/octet-stream' }

      $response.ContentType = $contentType
      $response.Headers.Add('X-Content-Type-Options', 'nosniff')
      $response.Headers.Add('X-Frame-Options', 'SAMEORIGIN')
      $response.Headers.Add('Referrer-Policy', 'strict-origin-when-cross-origin')

      $bytes = [System.IO.File]::ReadAllBytes($fullPath)
      $response.ContentLength64 = $bytes.Length
      try {
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
      } catch {
        # Ignorar desconexión anticipada del cliente (p. ej. streaming parcial de video)
      }
    } else {
      $response.StatusCode = 404
      $notFound = [System.Text.Encoding]::UTF8.GetBytes('404 - Recurso no encontrado')
      $response.ContentLength64 = $notFound.Length
      try {
        $response.OutputStream.Write($notFound, 0, $notFound.Length)
      } catch {}
    }

    try { $response.Close() } catch {}
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
