$files = Get-ChildItem -Filter *.html

foreach ($f in $files) {
    $content = [System.IO.File]::ReadAllText($f.FullName)
    if ($content -match '(?s)<ul class="mobile-nav-links">(.*?)</ul>') {
        $navHtml = $matches[1]
        $hrefMatches = [regex]::Matches($navHtml, 'href=["'']([^"'']+)["'']')
        foreach ($m in $hrefMatches) {
            $val = $m.Groups[1].Value
            if ($val -notmatch '\.html($|\?)' -and $val -notmatch '^#') {
                Write-Host "$($f.Name) mobile nav link without .html: $val"
            }
        }
    }
}
Write-Host "Mobile nav check complete."
