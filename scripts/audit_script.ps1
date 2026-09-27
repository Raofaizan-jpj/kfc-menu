$files = Get-ChildItem -Path . -Filter *.html
$results = @()

foreach ($f in $files) {
    $content = [System.IO.File]::ReadAllText($f.FullName)
    
    # Title
    $title = ''
    if ($content -match '<title>(.*?)</title>') { $title = $matches[1] }
    
    # Meta Description
    $desc = ''
    if ($content -match '<meta\s+name=["'']description["'']\s+content=["''](.*?)["'']') { $desc = $matches[1] }
    
    # Canonical
    $canonical = ''
    if ($content -match '<link\s+rel=["'']canonical["'']\s+href=["''](.*?)["'']') { $canonical = $matches[1] }
    
    # H1 count and text
    $h1Matches = [regex]::Matches($content, '<h1[^>]*>(.*?)</h1>', 'Singleline')
    $h1Count = $h1Matches.Count
    $h1Text = if ($h1Count -gt 0) { ($h1Matches | ForEach-Object { $_.Groups[1].Value -replace '<[^>]+>','' -replace '\s+',' ' }).Trim() -join ' | ' } else { 'NONE' }
    
    # H2, H3 count
    $h2Matches = [regex]::Matches($content, '<h2[^>]*>', 'Singleline')
    $h3Matches = [regex]::Matches($content, '<h3[^>]*>', 'Singleline')
    $h4Matches = [regex]::Matches($content, '<h4[^>]*>', 'Singleline')

    # Schema count & types
    $schemaMatches = [regex]::Matches($content, '<script\s+type=["'']application/ld\+json["'']>(.*?)</script>', 'Singleline')
    $schemaCount = $schemaMatches.Count
    $schemaTypes = @()
    foreach ($sm in $schemaMatches) {
        $jsonStr = $sm.Groups[1].Value
        $typeMatches = [regex]::Matches($jsonStr, '"@type"\s*:\s*"([^"]+)"')
        foreach ($tm in $typeMatches) {
            $schemaTypes += $tm.Groups[1].Value
        }
    }
    
    # Count of .html links
    $htmlLinkMatches = [regex]::Matches($content, 'href=["'']([^"'']+\.html(?:#[^"'']*)?)["'']')
    $htmlLinkCount = $htmlLinkMatches.Count
    
    # Images audit
    $imgMatches = [regex]::Matches($content, '<img\s+([^>]+)>')
    $totalImgs = $imgMatches.Count
    $missingAlt = 0
    $missingDim = 0
    $lazyCount = 0
    foreach ($im in $imgMatches) {
        $attrs = $im.Groups[1].Value
        if ($attrs -notmatch 'alt=') { $missingAlt++ }
        if ($attrs -notmatch 'width=' -or $attrs -notmatch 'height=') { $missingDim++ }
        if ($attrs -match 'loading=["'']lazy["'']') { $lazyCount++ }
    }

    # Open Graph & Twitter
    $ogTitle = ($content -match '<meta\s+property=["'']og:title["'']')
    $ogDesc = ($content -match '<meta\s+property=["'']og:description["'']')
    $ogImg = ($content -match '<meta\s+property=["'']og:image["'']')
    $twCard = ($content -match '<meta\s+name=["'']twitter:card["'']')
    
    $results += [PSCustomObject]@{
        File = $f.Name
        Title = $title
        TitleLen = $title.Length
        DescLen = $desc.Length
        Desc = $desc
        H1Count = $h1Count
        H1 = $h1Text
        H2Count = $h2Matches.Count
        H3Count = $h3Matches.Count
        H4Count = $h4Matches.Count
        Canonical = $canonical
        SchemaCount = $schemaCount
        SchemaTypes = ($schemaTypes -join ', ')
        HtmlLinks = $htmlLinkCount
        TotalImgs = $totalImgs
        MissingAlt = $missingAlt
        MissingDim = $missingDim
        LazyImgs = $lazyCount
        HasOG = ($ogTitle -and $ogDesc -and $ogImg)
        HasTwitter = $twCard
    }
}

$results | Export-Clixml -Path "scripts\audit_data.xml"
$results | Format-Table File, TitleLen, DescLen, H1Count, H2Count, HtmlLinks, TotalImgs, MissingAlt, MissingDim -AutoSize | Out-String | Write-Host
