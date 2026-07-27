# GitHub Actions Setup Guide

## Overview
Your Playwright framework has been optimized for GitHub Actions CI/CD pipeline. All tests will now run automatically on push and pull requests.

## Changes Made

### 1. **package.json** - Added Test Scripts
```json
"scripts": {
  "test": "playwright test",
  "test:headed": "playwright test --headed",
  "test:ui": "playwright test --ui",
  "test:debug": "playwright test --debug",
  "report": "playwright show-report"
}
```

**Why:** GitHub Actions needs an `npm test` command to execute tests.

---

### 2. **playwright.config.js** - Enhanced CI/CD Configuration

#### Key Changes:
- ✅ **Dynamic Timeouts**: Increased timeouts for CI environment (60s) vs local (40s)
- ✅ **Screenshot Capture**: Automatically captures screenshots on failed tests
- ✅ **Video Recording**: Records videos only for failed tests
- ✅ **Multiple Reporters**: 
  - `json` - Raw test data
  - `html` - Beautiful HTML report
  - `junit` - For CI integration
- ✅ **Better CI Detection**: Cleaner `isCI` variable

**Before:**
```javascript
retries: process.env.CI ? 2 : 0,
reporter: 'html',
```

**After:**
```javascript
const isCI = !!process.env.CI;
retries: isCI ? 2 : 0,
reporter: isCI ? [['json', ...], ['html', ...], ['junit', ...]] : 'html',
screenshot: 'only-on-failure',
video: 'retain-on-failure',
```

---

### 3. **Test Files** - Removed Hardcoded Waits

#### locatorsAndAssertionPractice.spec.js:
- **Removed**: `await loginPageObj.login.first().waitFor({state:'visible'})`
- **Reason**: Playwright's `expect` automatically waits for elements
- **Added**: Proper `waitUntil: 'networkidle'` in navigation

#### webTableExample.spec.js:
- **Removed**: `await page.waitForTimeout(3000)` (hardcoded 3-second wait)
- **Reason**: Flaky on CI; elements should be waited for explicitly
- **Added**: Proper expect assertions that wait for elements to be visible

---

### 4. **GitHub Actions Workflow** - Enhanced .github/workflows/playwright.yml

#### New Features:
✅ **Explicit Node.js caching** - Faster builds
✅ **CI environment variable** - Passed to Playwright config
✅ **Separate artifact uploads**:
   - HTML reports
   - JSON test results
   - JUnit XML for CI integration
✅ **Test Reporter integration** - Shows results directly in GitHub UI
✅ **Workflow dispatch** - Manually trigger tests from GitHub UI
✅ **Better organized steps** - Clear naming and structure

---

## Running Tests Locally

### All Tests
```bash
npm test
```

### With Browser Visible
```bash
npm run test:headed
```

### Interactive Mode
```bash
npm run test:ui
```

### Debug Mode
```bash
npm run test:debug
```

### View Last Report
```bash
npm run report
```

---

## GitHub Actions Behavior

### Triggers:
- ✅ On push to `main` or `master`
- ✅ On pull requests to `main` or `master`
- ✅ Manual trigger via "Run workflow" button

### What Happens:
1. Checks out code
2. Sets up Node.js (caches dependencies)
3. Installs npm packages
4. Installs Playwright browsers
5. Runs all tests with CI=true
6. Retries failed tests up to 2 times
7. Uploads artifacts:
   - `playwright-report/` - Interactive HTML report
   - `test-results/` - Raw test data (JSON & JUnit)
8. Posts test results to GitHub pull request

---

## Artifacts & Reports

### After Test Run:
1. **GitHub Actions Artifacts Tab** → Download `playwright-report.zip`
2. **Extract and open** `playwright-report/index.html` in browser
3. **View detailed results**: Each test, trace, screenshot, video

### In Pull Requests:
- Test summary appears automatically
- Failures highlighted with stack traces

---

## Debugging Failed Tests

### Local Debugging:
```bash
npm run test:debug
```

### CI Artifacts:
- **Screenshots** - Captured automatically on failure
- **Videos** - Recorded for failed tests only
- **Traces** - First retry failure captured for inspection

### Download & Inspect:
```bash
# Download artifacts from GitHub Actions
# Extract and examine:
# - playwright-report/index.html (open in browser)
# - test-results/results.json (raw data)
```

---

## Configuration Details

### Timeouts:
| Setting | Local | CI |
|---------|-------|-----|
| Test Timeout | 40s | 60s |
| Expect Timeout | 10s | 15s |
| Action Timeout | 10s | 15s |

### Workers:
- **Local**: Unlimited (parallel)
- **CI**: 1 (sequential, more stable)

---

## Common Issues & Fixes

### ❌ Tests Pass Locally but Fail on CI
- Check for hardcoded `page.waitForTimeout()` - remove these
- Use `expect()` assertions instead - they auto-wait
- Increase timeouts in config for CI environment

### ❌ Flaky Tests
- Ensure proper navigation waits: `waitUntil: 'networkidle'`
- Use element waits instead of time waits
- Check for race conditions in test logic

### ❌ Timeout Errors
- Increase `timeout` and `expect.timeout` in `playwright.config.js`
- Check network connectivity to test URLs
- Review logs in GitHub Actions output

---

## Next Steps

1. ✅ Commit these changes to your repository
2. ✅ Push to `main` or `master` branch
3. ✅ GitHub Actions will automatically run tests
4. ✅ Monitor the "Actions" tab for results
5. ✅ Download artifacts to verify reports

---

## Additional Resources

- [Playwright Docs](https://playwright.dev)
- [GitHub Actions Documentation](https://docs.github.com/actions)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
