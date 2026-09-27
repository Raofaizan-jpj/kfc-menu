$files = Get-ChildItem -Path . -Filter *.html
$existingFiles = $files.Name
$brokenLinks = @()

foreach ($f in $files) {
    $content = [System.IO.File]::ReadAllText($f.FullName)
    $links = [regex]::Matches($content, '<a\s+[^>]*href=["'']([^"'']+)["'']')
    
    foreach ($link in $links) {
        $val = $link.Groups[1].Value
        if ($val -match '^(https?://|mailto:|tel:|#|javascript:)') { continue }
        
        $target = $val -replace '[?#].*$', ''
        if ($target -eq '') { continue }
        
        if ($target -match '\.html$') {
            if ($existingFiles -notcontains $target) {
                $brokenLinks += [PSCustomObject]@{
                    Source = $f.Name
                    Href = $val
                    Target = $target
                }
            }
        } else {
            $normalized = ($target -replace '^/', '') + '.html'
            if ($existingFiles -notcontains $normalized -and $target -ne '/') {
                $brokenLinks += [PSCustomObject]@{
                    Source = $f.Name
                    Href = $val
                    Target = $target
                }
            }
        }
    }
}

if ($brokenLinks.Count -gt 0) {
    Write-Host "FOUND REAL BROKEN <A HREF> LINKS ($($brokenLinks.Count)):"
    $brokenLinks | Format-Table -AutoSize | Out-String | Write-Host
} else {
    Write-Host "All <a href> target files exist in directory."
}
