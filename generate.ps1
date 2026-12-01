param(
    [Parameter(Mandatory)]
    [string]$TemplateRoot,

    [Parameter(Mandatory)]
    [string]$TargetRoot,

    [Parameter(Mandatory)]
    [string]$Namespace
)
$templatesFullPath = (Resolve-Path $TemplateRoot).Path

Get-ChildItem $TemplateRoot -Recurse  -File |
    Where-Object {
        $_.Name -like '*.tsx' -or
        $_.Name -like '*.ts' -or
		$_.Name -like '*.html' -or
		$_.Name -like '*.css' -or
        $_.Name -like '*.json' -or
		$_.Name -like '*.example'-or
		$_.Name -like '.gitignore'-or
		$_.Name -like '*.tpl'	
    } | ForEach-Object {
    # относительный путь
    $relativePath = $_.FullName.Substring($templatesFullPath.Length)

    $targetPath   = Join-Path $TargetRoot $relativePath.Replace(".tpl","")
    $targetDir = Split-Path $targetPath

    # папка назначения
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
    
    # обработка шаблона
    $content = Get-Content $_.FullName -Raw
	
	$replacements = @{
    Namespace = $Namespace
    Layer     = "Controllers"
    ClassName = "UserController"
}

foreach ($key in $replacements.Keys) {
    $content = $content -replace "\{\{$key\}\}", $replacements[$key]
}
    Set-Content -Path $targetPath -Value $content #-Encoding UTF8	
   
}


   