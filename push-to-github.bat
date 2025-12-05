@echo off
echo ========================================
echo   Fazendo Push para GitHub
echo ========================================
echo.

echo Verificando status do Git...
git status
echo.

echo Verificando commits...
git log --oneline -3
echo.

echo Verificando remote...
git remote -v
echo.

echo Fazendo push para origin/main...
git push -u origin main
echo.

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo   Push realizado com sucesso!
    echo ========================================
) else (
    echo.
    echo ========================================
    echo   Erro ao fazer push. Verifique:
    echo   - Credenciais do GitHub
    echo   - Permissoes do repositorio
    echo   - Conexao com a internet
    echo ========================================
)

pause
