<#
PowerShell helper script to bootstrap, install deps, initialize git, push to remote, and run the dev server.

USAGE: Open PowerShell in the project root and run:
  .\scripts\setup-and-push.ps1

The script will:
- Optionally set execution policy for current user (requires confirmation)
- Ensure npm uses the public registry
- Clear npm cache
- Install dependencies (legacy-peer-deps)
- Initialize git (if needed), create commit, and push to a remote you provide
- Start the Vite dev server

Note: Pushing requires Git credentials (PAT if 2FA).
#>

param()

function Prompt-YesNo($message) {
    $response = Read-Host "$message (Y/N)"
    return $response -match '^[Yy]'
}

Write-Host "== Environment check =="
node --version
npm --version

if (Prompt-YesNo "Do you want to set ExecutionPolicy for CurrentUser to RemoteSigned (allows running npm scripts)?") {
    try {
        Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
        Write-Host "ExecutionPolicy set to RemoteSigned for CurrentUser"
    } catch {
        Write-Warning "Failed to set ExecutionPolicy: $_"
    }
}

Write-Host "Setting npm registry to https://registry.npmjs.org/"
npm config set registry https://registry.npmjs.org/
npm config get registry

if (Prompt-YesNo "Clean npm cache before install?") {
    npm cache clean --force
}

Write-Host "Installing dependencies (this can take a while)..."
npm.cmd install --legacy-peer-deps

if ($LASTEXITCODE -ne 0) {
    Write-Error "npm install failed. Check output above. Aborting."
    exit 1
}

Write-Host "npm install completed."

if (-not (Test-Path .git)) {
    Write-Host "Initializing git repository..."
    git init
}

$remote = Read-Host "Enter Git remote URL to push to (leave empty to skip push)"
if ($remote -ne "") {
    try {
        git remote remove origin -ErrorAction SilentlyContinue
    } catch {}
    git remote add origin $remote
    git add .
    git commit -m "chore: initial commit - scaffold"
    git branch -M main
    Write-Host "Pushing to $remote (you may be prompted for credentials)..."
    git push -u origin main
    if ($LASTEXITCODE -ne 0) {
        Write-Warning "git push failed. Check your credentials or remote URL."
    } else {
        Write-Host "Push succeeded."
    }
} else {
    Write-Host "Skipping git push as no remote provided."
}

Write-Host "Starting dev server (npm run dev). Press Ctrl+C to stop."
npm run dev
