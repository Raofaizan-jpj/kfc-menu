$files = Get-ChildItem -Path . -Filter *.html
$schemaErrors = @()

foreach ($f in $files) {
    $content = [System.IO.File]::ReadAllText($f.FullName)
    $matches = [regex]::Matches($content, '<script\s+type=["'']application/ld\+json["'']>(.*?)</script>', 'Singleline')
    
    $idx = 0
    foreach ($m in $matches) {
        $idx++
        $json = $m.Groups[1].Value.Trim()
        try {
            $parsed = $json | ConvertFrom-Json
            
            # Additional semantic checks
            # Check if @context exists
            if (-not $parsed.'@context') {
                $schemaErrors += [PSCustomObject]@{
                    File = $f.Name
                    Block = $idx
                    Error = "Missing @context"
                }
            }
            # Check if @type exists
            if (-not $parsed.'@type') {
                $schemaErrors += [PSCustomObject]@{
                    File = $f.Name
                    Block = $idx
                    Error = "Missing @type"
                }
            }
        } catch {
            $schemaErrors += [PSCustomObject]@{
                File = $f.Name
                Block = $idx
                Error = "JSON Parse Error: $($_.Exception.Message)"
            }
        }
    }
}

if ($schemaErrors.Count -gt 0) {
    Write-Host "SCHEMA ERRORS FOUND ($($schemaErrors.Count)):"
    $schemaErrors | Format-Table -AutoSize | Out-String | Write-Host
} else {
    Write-Host "All JSON-LD blocks in HTML files are syntactically valid JSON!"
}
