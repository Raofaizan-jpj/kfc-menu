$filePath = Join-Path (Split-Path -Parent $PSScriptRoot) "cities.html"
$content = [System.IO.File]::ReadAllText($filePath, [System.Text.Encoding]::UTF8)

# 1. Fix Mojibake via char codes
$mojibakeBullet = [string][char]0x00E2 + [char]0x20AC + [char]0x00A2
$cleanBullet = " &bull; "
$content = $content.Replace($mojibakeBullet, $cleanBullet)

$mojibakeClock = [string][char]0x00F0 + [char]0x0178 + [char]0x2022 + [char]0x2019
$cleanClock = "&#128340; "
$content = $content.Replace($mojibakeClock, $cleanClock)

# clean byte representations

# 2. Fix Links for each city in the grid
$slugs = @(
    "new-york", "los-angeles", "chicago", "houston", "miami", "dallas",
    "phoenix", "philadelphia", "san-antonio", "san-diego", "atlanta",
    "orlando", "las-vegas", "seattle", "denver", "san-francisco",
    "boston", "austin", "columbus", "charlotte", "indianapolis", "jacksonville"
)

foreach ($s in $slugs) {
    # Replace query parameter links
    $content = $content.Replace("href=`"city.html?city=$s`"", "href=`"/city-$s`"")
    $content = $content.Replace("href='city.html?city=$s'", "href='/city-$s'")
    $content = $content.Replace("href=`"/city?city=$s`"", "href=`"/city-$s`"")
    # Replace .html links
    $content = $content.Replace("href=`"city-$s.html`"", "href=`"/city-$s`"")
    $content = $content.Replace("href='city-$s.html'", "href='/city-$s'")
}

# 3. Update dedicatedCityRoutes in JavaScript
$oldDedicatedRoutes = @"
      const dedicatedCityRoutes = {
        'new-york': 'city-new-york.html',
        'los-angeles': 'city-los-angeles.html',
        'chicago': 'city-chicago.html',
        'houston': 'city-houston.html',
        'miami': 'city-miami.html',
        'dallas': 'city-dallas.html'
      };
"@

$newDedicatedRoutes = @"
      const dedicatedCityRoutes = {
        'new-york': '/city-new-york',
        'los-angeles': '/city-los-angeles',
        'chicago': '/city-chicago',
        'houston': '/city-houston',
        'miami': '/city-miami',
        'dallas': '/city-dallas',
        'phoenix': '/city-phoenix',
        'philadelphia': '/city-philadelphia',
        'san-antonio': '/city-san-antonio',
        'san-diego': '/city-san-diego',
        'atlanta': '/city-atlanta',
        'orlando': '/city-orlando',
        'las-vegas': '/city-las-vegas',
        'seattle': '/city-seattle',
        'denver': '/city-denver',
        'san-francisco': '/city-san-francisco',
        'boston': '/city-boston',
        'austin': '/city-austin',
        'columbus': '/city-columbus',
        'charlotte': '/city-charlotte',
        'indianapolis': '/city-indianapolis',
        'jacksonville': '/city-jacksonville'
      };
"@

$content = $content.Replace($oldDedicatedRoutes, $newDedicatedRoutes)

# Update targetUrl fallback
$content = $content.Replace('city.html?city=${encodeURIComponent(city.slug)}', '/city-${encodeURIComponent(city.slug)}')

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($filePath, $content, $utf8NoBom)
Write-Host "cities.html successfully updated and cleaned!"
