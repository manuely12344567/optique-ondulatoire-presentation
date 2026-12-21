@echo off
chcp 65001 >nul
setlocal
where dotnet >nul 2>nul
if errorlevel 1 (
  echo Erreur : le SDK .NET 8 est requis uniquement pour fabriquer l'executable.
  echo Installez le SDK .NET 8 depuis https://dotnet.microsoft.com/download/dotnet/8.0 puis relancez ce fichier.
  pause
  exit /b 1
)
echo Compilation autonome du lanceur Windows x64...
dotnet publish "%~dp0launcher-src\Launcher.csproj" -c Release -r win-x64 --self-contained true -o "%~dp0"
if errorlevel 1 (
  echo Echec de compilation. Verifiez le SDK .NET 8 et la connexion Internet requise pour sa premiere compilation.
  pause
  exit /b 1
)
copy /y "%~dp0README.txt" "%~dp0README.txt" >nul
echo Lanceur cree : %~dp0Lancer_Presentation.exe
echo Copiez tout le dossier distribution sur le PC cible. Aucun SDK .NET n'y sera requis.
pause
