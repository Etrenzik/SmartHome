# Etrenzik Platform - Windows Setup Script
# Run this in PowerShell as Administrator
# Usage: .\setup.ps1

$ErrorActionPreference = "Stop"
$ProjectDir = "C:\etrenzik-platform"
$NodeVersion = "20"

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  Etrenzik LED Platform - Setup Script" -ForegroundColor Cyan
Write-Host "  Located: $ProjectDir" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# ── Step 1: Check for Node.js ──────────────────────────────────────────────
Write-Host "[1/5] Checking for Node.js..." -ForegroundColor Yellow

$nodeExists = $null
try { $nodeExists = Get-Command node -ErrorAction SilentlyContinue } catch {}

if (-not $nodeExists) {
    Write-Host ""
    Write-Host "  Node.js not found. Downloading installer..." -ForegroundColor Red
    Write-Host "  Please install Node.js $NodeVersion LTS from:" -ForegroundColor White
    Write-Host "  https://nodejs.org/en/download/" -ForegroundColor Blue
    Write-Host ""
    
    # Try to open browser automatically
    try {
        Start-Process "https://nodejs.org/en/download/"
        Write-Host "  Opened download page in browser." -ForegroundColor Green
    } catch {}
    
    Write-Host ""
    Write-Host "  After installing Node.js, restart this script." -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
} else {
    $nodeVer = node --version
    Write-Host "  Node.js found: $nodeVer" -ForegroundColor Green
}

# ── Step 2: Navigate to Project ────────────────────────────────────────────
Write-Host "[2/5] Navigating to project directory..." -ForegroundColor Yellow

if (-not (Test-Path $ProjectDir)) {
    Write-Host "  ERROR: Project directory not found: $ProjectDir" -ForegroundColor Red
    Write-Host "  Make sure the etrenzik-platform folder exists at C:\" -ForegroundColor White
    Read-Host "Press Enter to exit"
    exit 1
}

Set-Location $ProjectDir
Write-Host "  Working in: $ProjectDir" -ForegroundColor Green

# ── Step 3: Create .env.local if not present ───────────────────────────────
Write-Host "[3/5] Setting up environment variables..." -ForegroundColor Yellow

if (-not (Test-Path ".env.local")) {
    if (Test-Path ".env.example") {
        Copy-Item ".env.example" ".env.local"
        Write-Host "  Created .env.local from .env.example" -ForegroundColor Green
        Write-Host ""
        Write-Host "  IMPORTANT: Edit .env.local and add your API keys:" -ForegroundColor Yellow
        Write-Host "    - OPENAI_API_KEY (required for AI chat)" -ForegroundColor White
        Write-Host "    - NEXTAUTH_SECRET (generate below)" -ForegroundColor White
        Write-Host "    - DATABASE_URL (optional for dev)" -ForegroundColor White
        Write-Host ""
        
        # Generate NEXTAUTH_SECRET
        $secret = -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})
        $envContent = Get-Content ".env.local" -Raw
        $envContent = $envContent -replace "your-random-secret-here", $secret
        Set-Content ".env.local" $envContent
        Write-Host "  Auto-generated NEXTAUTH_SECRET in .env.local" -ForegroundColor Green
    } else {
        Write-Host "  WARNING: .env.example not found. Skipping env setup." -ForegroundColor Yellow
    }
} else {
    Write-Host "  .env.local already exists — skipping" -ForegroundColor Green
}

# ── Step 4: Install npm packages ───────────────────────────────────────────
Write-Host "[4/5] Installing npm packages (this may take 3-5 minutes)..." -ForegroundColor Yellow
Write-Host ""

npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "  ERROR: npm install failed." -ForegroundColor Red
    Write-Host "  Try running: npm install --legacy-peer-deps" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "  Packages installed successfully." -ForegroundColor Green

# ── Step 5: Build check ────────────────────────────────────────────────────
Write-Host "[5/5] Checking build (type check only)..." -ForegroundColor Yellow
Write-Host "  Skipping full build — run 'npm run build' separately if needed." -ForegroundColor Gray

# ── Done ───────────────────────────────────────────────────────────────────
Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  SETUP COMPLETE!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  To start the development server:" -ForegroundColor White
Write-Host "    cd C:\etrenzik-platform" -ForegroundColor Yellow
Write-Host "    npm run dev" -ForegroundColor Yellow
Write-Host ""
Write-Host "  Then open: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "  To deploy to Vercel:" -ForegroundColor White
Write-Host "    npm install -g vercel" -ForegroundColor Yellow
Write-Host "    vercel --prod" -ForegroundColor Yellow
Write-Host ""
Write-Host "  Full deployment guide: SETUP.md" -ForegroundColor Gray
Write-Host ""

$startNow = Read-Host "Start development server now? (y/n)"
if ($startNow -eq "y" -or $startNow -eq "Y") {
    Write-Host ""
    Write-Host "Starting Etrenzik platform at http://localhost:3000 ..." -ForegroundColor Green
    Write-Host "(Press Ctrl+C to stop)" -ForegroundColor Gray
    Write-Host ""
    npm run dev
}
