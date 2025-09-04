# Git Setup Guide for Fire-Fest

## 🚀 Initial Git Repository Setup

### 1. Initialize Git Repository
```bash
git init
```

### 2. Add All Files
```bash
git add .
```

### 3. Initial Commit
```bash
git commit -m "Initial commit: Fire-Fest v0.01.0 - Core systems operational"
```

### 4. Add Remote Repository (Optional)
```bash
git remote add origin <your-repository-url>
git branch -M main
git push -u origin main
```

## 📋 Pre-Commit Checklist

Before committing, ensure:

- [ ] All sensitive data is in `.gitignore`
- [ ] No large binary files are tracked
- [ ] Documentation is up to date
- [ ] Version numbers are correct
- [ ] License file is present and correct

## 🔒 Security Considerations

### Files Never to Commit:
- API keys and secrets
- Personal configuration files
- Large binary assets
- Temporary files
- Build artifacts

### Protected by .gitignore:
- `node_modules/`
- `dist/`
- `.env*`
- IDE files
- OS files
- Logs

## 📝 Commit Message Convention

Use descriptive commit messages:

```
feat: add new feature
fix: bug fix
docs: documentation update
style: code formatting
refactor: code refactoring
test: add tests
chore: maintenance tasks
```

## 🏷️ Version Tagging

Tag releases for easy tracking:

```bash
git tag -a v0.01.0 -m "Version 0.01.0: Core systems operational"
git push origin v0.01.0
```

## 🔄 Branch Strategy

- `main`: Production-ready code
- `develop`: Development branch
- `feature/*`: Feature branches
- `hotfix/*`: Critical bug fixes

## ⚠️ License Compliance

Remember: This project uses a proprietary license that restricts:
- Reproduction
- Distribution
- Commercial use
- Forking
- Modification

Ensure all contributors understand the license terms.
