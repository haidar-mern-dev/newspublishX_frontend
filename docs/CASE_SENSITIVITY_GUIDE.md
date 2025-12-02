# Case Sensitivity Prevention Guide

This project implements a comprehensive approach to prevent case sensitivity issues that can cause build failures, especially when deploying to case-sensitive file systems (like Linux servers) from case-insensitive development environments (like macOS/Windows).

## 🛡️ Multi-Layered Prevention Strategy

### 1. **ESLint Configuration with Import Rules**

- **File**: `eslint.config.js`
- **Purpose**: Catches import case mismatches during development
- **Features**:
  - Validates import paths exist with correct case
  - Enforces consistent import ordering
  - Detects circular dependencies
  - Validates alias imports

### 2. **Development Scripts**

- **File**: `scripts/check-case-sensitivity.js`
- **Purpose**: Local validation before commits
- **Usage**: `npm run check-case`
- **Features**:
  - Checks for duplicate filenames with different cases
  - Validates import statement case sensitivity
  - Provides detailed error reporting

### 3. **GitHub Actions CI/CD**

- **File**: `.github/workflows/case-sensitivity-check.yml`
- **Purpose**: Automated validation on pull requests
- **Features**:
  - Runs on every PR and push to main/develop
  - Performs comprehensive case sensitivity checks
  - Fails the build if issues are found

### 4. **VS Code Integration**

- **File**: `.vscode/settings.json`
- **Purpose**: IDE-level prevention and assistance
- **Features**:
  - Auto-fix ESLint issues on save
  - Better import suggestions
  - Consistent formatting

## 🚀 Usage

### For Developers

#### Before Committing

```bash
# Check for case sensitivity issues
npm run check-case

# Run full pre-commit checks
npm run pre-commit

# Safe build with all checks
npm run build:safe
```

#### During Development

- VS Code will automatically highlight import issues
- ESLint will catch case mismatches in real-time
- Auto-fix will organize imports on save

### For CI/CD

The GitHub Actions workflow automatically runs on:

- Pull requests to `main` or `develop`
- Direct pushes to `main` or `develop`

## 🔧 Available Scripts

| Script               | Purpose          | Description                       |
| -------------------- | ---------------- | --------------------------------- |
| `npm run check-case` | Local validation | Check for case sensitivity issues |
| `npm run pre-commit` | Pre-commit hook  | Run case check + linting          |
| `npm run build:safe` | Safe build       | Full validation + build           |
| `npm run lint`       | ESLint           | Run ESLint with import rules      |

## 🎯 Best Practices

### 1. **File Naming Conventions**

- Use consistent casing for all files
- Prefer PascalCase for React components (`UserProfile.jsx`)
- Use camelCase for utilities and hooks (`useAuth.js`)
- Use kebab-case for non-component files (`api-client.js`)

### 2. **Import Practices**

```javascript
// ✅ Good - Use exact case
import UserProfile from './UserProfile';
import { formatDate } from '../utils/dateUtils';

// ❌ Bad - Case mismatch
import UserProfile from './userprofile';
import { formatDate } from '../utils/DateUtils';
```

### 3. **Directory Structure**

```
src/
├── components/     # PascalCase for component files
│   ├── UserProfile.jsx
│   └── Navigation.jsx
├── utils/          # camelCase for utility files
│   ├── dateUtils.js
│   └── apiClient.js
├── hooks/          # camelCase with 'use' prefix
│   └── useAuth.js
└── pages/          # PascalCase for page components
    └── HomePage.jsx
```

### 4. **Alias Usage**

Use the configured aliases to avoid relative path issues:

```javascript
// ✅ Good - Using aliases
import UserProfile from 'components/UserProfile';
import { formatDate } from 'utils/dateUtils';

// ❌ Avoid - Complex relative paths
import UserProfile from '../../../components/UserProfile';
```

## 🚨 Troubleshooting

### Common Issues

1. **"Import path case mismatch" error**

   - Check the actual filename case in the file system
   - Update the import statement to match exactly

2. **"File not found" error**

   - Verify the file exists at the specified path
   - Check for typos in the import path

3. **ESLint import/no-unresolved error**
   - Ensure the file extension is correct
   - Verify alias configuration in `vite.config.js` matches ESLint settings

### Quick Fixes

```bash
# Run the case sensitivity checker
npm run check-case

# Auto-fix ESLint issues
npm run lint -- --fix

# Check specific directory
node scripts/check-case-sensitivity.js src/components
```

## 🔄 Integration with Git Hooks

To automatically run checks before commits, add to your `.git/hooks/pre-commit`:

```bash
#!/bin/sh
npm run pre-commit
```

Make it executable:

```bash
chmod +x .git/hooks/pre-commit
```

## 📊 Monitoring

The system provides detailed reporting:

- Local script shows exact file and line numbers
- GitHub Actions logs all issues found
- ESLint integration shows issues in your IDE

## 🎉 Benefits

1. **Prevents Production Failures**: Catches issues before deployment
2. **Faster Development**: Immediate feedback in IDE
3. **Consistent Codebase**: Enforces naming conventions
4. **Automated Validation**: No manual checking required
5. **Team Collaboration**: Same standards for all developers

This comprehensive approach ensures that case sensitivity issues become a thing of the past! 🚀
