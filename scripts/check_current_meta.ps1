$files = Get-ChildItem -Filter *.html

$results = foreach ($f in $files) {
    $c = [System.IO.File]::ReadAllText($f.FullName)
    $t = ''
    $d = ''
    if ($c -match '<title>(.*?)</title>') { $t = $matches[1] }
    if ($c -match '<meta\s+name="description"\s+content="([^"]*)"') {
        $d = $matches[1]
    } elseif ($c -match '<meta\s+content="([^"]*)"\s+name="description"') {
        $d = $matches[1]
    }
    [PSCustomObject]@{
        File = $f.Name
        TitleLen = $t.Length
        DescLen = $d.Length
        Title = $t
        Desc = $d
    }
}

$results | Format-Table File, TitleLen, DescLen, Title -AutoSize
