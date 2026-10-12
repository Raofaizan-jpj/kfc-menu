$pages = @(
    "/",
    "/menu",
    "/burgers",
    "/chicken",
    "/combos",
    "/signature-boxes",
    "/family-deals",
    "/snacks",
    "/beverages",
    "/deals",
    "/cities",
    "/city-new-york",
    "/city-los-angeles",
    "/city-chicago",
    "/city-houston",
    "/city-miami",
    "/city-dallas",
    "/city-phoenix",
    "/city-philadelphia",
    "/city-san-antonio",
    "/city-san-diego",
    "/city-atlanta",
    "/city-orlando",
    "/city-las-vegas",
    "/city-seattle",
    "/city-denver",
    "/city-san-francisco",
    "/city-boston",
    "/city-austin",
    "/city-columbus",
    "/city-charlotte",
    "/city-indianapolis",
    "/city-jacksonville",
    "/about",
    "/contact",
    "/editorial-policy",
    "/privacy-policy",
    "/terms-of-service",
    "/disclaimer",
    "/robots.txt",
    "/sitemap.xml",
    "/llms.txt"
)

$domain = "https://kfc-menu-orpin.vercel.app"

Write-Host "Verifying all production routes at $domain..."
foreach ($p in $pages) {
    try {
        $res = Invoke-WebRequest -Uri "$domain$p" -UseBasicParsing -MaximumRedirection 5
        $title = ''
        if ($res.Content -match '<title>(.*?)</title>') { $title = $matches[1] }
        Write-Host "PASS [$($res.StatusCode)]: $domain$p -> Title: $title"
    } catch {
        Write-Host "FAIL: $domain$p -> $($_.Exception.Message)"
    }
}
