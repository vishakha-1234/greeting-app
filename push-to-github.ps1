# Run this script from the GreetingApp folder after Git is installed and configured.
# Usage: .\push-to-github.ps1

Set-Location $PSScriptRoot

git init
git add -A
git status
git commit -m "Initial commit: Greeting web app with confetti, party popper, and glowing burst animations"
git branch -M main
git remote add origin https://github.com/vishakha-1234/vishakha.git
git push -u origin main

Write-Host "Done. If push failed, ensure you have Git installed, are logged in, and the remote repo exists."
