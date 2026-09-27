$files = Get-ChildItem -Filter *.html
$expected = @('index.html', 'menu.html', 'burgers.html', 'chicken.html', 'combos.html', 'signature-boxes.html', 'deals.html', 'cities.html')

foreach ($f in $files) {
    $content = [System.IO.File]::ReadAllText($f.FullName)
    if ($content -match '(?s)<ul class="nav-desktop">(.*?)</ul>') {
        $navHtml = $matches[1]
        $hrefMatches = [regex]::Matches($navHtml, 'href=["'']([^"'']+)["'']')
        $links = @($hrefMatches | ForEach-Object { $_.Groups[1].Value })
        
        $diff = $links | Where-Object { $expected -notcontains $_ }
        if ($diff) {
            Write-Host "$($f.Name) has unexpected nav links: $($diff -join ', ')"
        }
    } else {
        Write-Host "$($f.Name) does NOT have <ul class='nav-desktop'>"
    }
}
Write-Host "Nav check complete."
