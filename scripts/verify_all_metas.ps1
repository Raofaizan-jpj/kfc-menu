$files = Get-ChildItem -Filter *.html

$list = foreach ($f in $files) {
    $content = [System.IO.File]::ReadAllText($f.FullName, [System.Text.Encoding]::UTF8)
    
    $title = ''
    if ($content -match '<title>(.*?)</title>') {
        $title = $matches[1]
    }
    
    $desc = ''
    if ($content -match '<meta\s+name="description"\s+content="([^"]*)"') {
        $desc = $matches[1]
    }
    
    $tLen = $title.Length
    $dLen = $desc.Length
    
    $tOk = ($tLen -ge 50 -and $tLen -le 55)
    $dOk = ($dLen -ge 150 -and $dLen -le 154)
    
    [PSCustomObject]@{
        File     = $f.Name
        TitleLen = $tLen
        TitleOK  = $tOk
        DescLen  = $dLen
        DescOK   = $dOk
        Title    = $title
        Desc     = $desc
    }
}

Write-Host "=================== VERIFICATION AUDIT REPORT ==================="
$list | Format-Table File, TitleLen, TitleOK, DescLen, DescOK -AutoSize | Out-String | Write-Host

$allTitleOk = ($list | Where-Object { -not $_.TitleOK }).Count -eq 0
$allDescOk  = ($list | Where-Object { -not $_.DescOK }).Count -eq 0

$uniqueTitles = ($list.Title | Select-Object -Unique).Count
$uniqueDescs  = ($list.Desc | Select-Object -Unique).Count
$totalFiles   = $list.Count

Write-Host "Total Files: $totalFiles"
Write-Host "All Titles in 50..55: $allTitleOk"
Write-Host "All Descs in 150..154: $allDescOk"
Write-Host "Unique Titles: $uniqueTitles / $totalFiles"
Write-Host "Unique Descs:  $uniqueDescs / $totalFiles"

if ($allTitleOk -and $allDescOk -and $uniqueTitles -eq $totalFiles -and $uniqueDescs -eq $totalFiles) {
    Write-Host "`n>>> 100% PERFECT COMPLIANCE WITH USER SPECIFICATIONS! <<<"
} else {
    Write-Error "Verification failed! Review above table."
}
