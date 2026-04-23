Get-ChildItem -Path . -Recurse | Where-Object { $_.FullName -notmatch "node_modules" -and $_.FullName -notmatch "\.git" } | Compress-Archive -DestinationPath project_code.zip -Force
