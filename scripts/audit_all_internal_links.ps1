$files = Get-ChildItem -Filter *.html
$report = @()

foreach ($f in $files) {
    $content = [System.IO.File]::ReadAllText($f.FullName)
    $matches = [regex]::Matches($content, '<a\s+[^>]*href=["'']([^"'']+)["'']')
    foreach ($m in $matches) {
        $href = $m.Groups[1].Value
        if ($href -match '^(https?://|mailto:|tel:|#|javascript:|\$)') { continue }
        $clean = $href -replace '[?#].*$', ''
        if ($clean -eq '') { continue }
        
        $exists = Test-Path $clean
        $isRootSlash = $clean.StartsWith('/')
        $hasHtmlExt = $clean.EndsWith('.html')
        
        if (-not $exists -or $isRootSlash -or -not $hasHtmlExt) {
            $report += [PSCustomObject]@{
                Source = $f.Name
                Href = $href
                CleanPath = $clean
                Exists = $exists
                StartsSlash = $isRootSlash
            }
        }
    }
}

if ($report.Count -eq 0) {
    Write-Host "SUCCESS: Every single internal link in all 25 HTML files points to an existing .html file without leading slashes!"
} else {
    Write-Host "Found $($report.Count) potentially problematic links:"
    $report | Format-Table -AutoSize | Out-String | Write-Host
}
