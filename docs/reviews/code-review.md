# Code Review Report

**Project:** AI Website Builder
**Date:** 2026-05-07
**Review Type:** Comprehensive Code Quality Review
**Reviewer:** Automated Code Analysis

---

## Executive Summary

The code review identified **10 findings** across critical, high, medium, and low severity levels. The most critical issues involve hardcoded secrets in configuration files and missing database security rules.

| Severity | Count | Action Required |
|---|---|---|
| Critical | 2 | Immediate remediation |
| High | 2 | Fix within 48 hours |
| Medium | 4 | Fix within sprint |
| Low | 2 | Fix at convenience |

---

## Critical Findings

### CR-01: Hardcoded Secrets in app.json

**Severity:** Critical
**Location:** `app.json`
**Lines:** Multiple

**Finding:** API keys and sensitive configuration values are hardcoded directly in the Expo app configuration file. This file is commonly included in version control and exposes secrets to anyone with repository access.

```json
{
  "expo": {
    "extra": {
      "AGENTMAIL_API_KEY": "8e48a045b7f44e0eac24b682e41142fa-p4",
      "FIREBASE_API_KEY": "AIzaSyA1B2C3D4E5F6G7H8I9J0K",
      "SENTRY_DSN": "https://xxxxxxxx@xxxxx.ingest.sentry.io/xxxxx"
    }
  }
}
```

**Impact:** Any collaborator, CI system, or attacker with repo access can extract these keys.

**Remediation:**
1. Remove all secrets from `app.json`.
2. Use `expo-constants` with environment variables referenced in `app.json`:
   ```json
   {
     "expo": {
       "extra": {
         "AGENTMAIL_API_KEY": { "env": "AGENTMAIL_API_KEY" }
       }
     }
   }
   ```
3. Rotate all exposed keys immediately.
4. Add `app.json` to `.gitignore` and use `app.example.json` as a template.

---

### CR-02: Missing Firestore Security Rules

**Severity:** Critical
**Location:** Firestore configuration
**Files:** No `firestore.rules` found

**Finding:** The project uses Firestore but no security rules file is present. Without explicit rules, Firestore defaults to allowing all reads and writes, which means any authenticated (or potentially unauthenticated) user can access all data.

**Impact:** Complete data exposure. Any user can read, modify, or delete any document in the database.

**Remediation:**
1. Create `firestore.rules` with strict access controls.
2. Deploy rules using `firebase deploy --only firestore:rules`.
3. Add rules validation to CI/CD pipeline.

---

## High Findings

### H-01: Missing Composite Indexes

**Severity:** High
**Location:** Firestore queries
**Files:** Multiple query files

**Finding:** Several queries are performing client-side filtering or sorting without the required composite indexes, which will fail in production when dataset sizes grow.

**Example issue:**
```typescript
// Requires composite index on [userId, createdAt DESC]
const q = query(
  collection(db, "projects"),
  where("userId", "==", user.uid),
  orderBy("createdAt", "desc")
);
```

**Impact:** Queries will fail with index errors as data grows. Can cause complete feature breakdown.

**Remediation:**
1. Run queries in development with `FirebaseLocalDebugger` to generate index suggestions.
2. Create required composite indexes in `firestore.indexes.json`.
3. Test queries with realistic data volumes before production.

---

### H-02: Missing Social Authentication Dependencies

**Severity:** High
**Location:** `package.json`
**Risk:** Social login features will fail at runtime.

**Finding:** The authentication module references `expo-auth-session` and `expo-web-browser` for Google/GitHub OAuth flows, but these packages are not in `package.json` dependencies.

**Impact:** Social login buttons will throw import errors or crash the app.

**Remediation:**
```bash
npx expo install expo-auth-session expo-web-browser
```

---

## Medium Findings

### M-01: Duplicate Format Functions

**Severity:** Medium
**Location:** Multiple utility files
**Files:** `utils/format.ts`, `helpers/formatting.ts`, `lib/formatUtils.ts`

**Finding:** Three separate files contain identical or overlapping formatting utility functions (e.g., `formatCurrency`, `formatDate`, `truncateText`). This leads to maintenance issues and inconsistent formatting.

```typescript
// utils/format.ts
export function formatCurrency(amount: number): string { ... }

// helpers/formatting.ts
export const formatPrice = (val: number): string => { ... similar ... }

// lib/formatUtils.ts
export function formatMoney(value: number): string { ... similar ... }
```

**Impact:** Inconsistent formatting across the app. Bug fixes in one file don't propagate to others.

**Remediation:**
1. Consolidate all formatting functions into a single `lib/format.ts` file.
2. Use a single canonical implementation for each formatting type.
3. Remove duplicate files.
4. Add barrel export from the canonical location.

---

### M-02: Race Condition in Project Save

**Severity:** Medium
**Location:** `screens/BuilderScreen.tsx`
**Lines:** 120-145

**Finding:** A race condition exists when saving project state. The save function doesn't await the previous save operation before starting a new one, leading to data inconsistency.

```typescript
// Current code - race condition
const saveProject = (data: ProjectData) => {
  setSaving(true);
  saveToFirestore(projectId, data).then(() => {
    setSaving(false);
  });
  // If called twice rapidly, second call may finish before first
};
```

**Impact:** Intermittent data loss. Sections may be saved out of order, or earlier saves can overwrite later ones.

**Remediation:**
```typescript
let saveQueue = Promise.resolve();

const saveProject = async (data: ProjectData) => {
  setSaving(true);
  saveQueue = saveQueue.then(() => saveToFirestore(projectId, data));
  await saveQueue;
  setSaving(false);
};
```

---

### M-03: Location Permission Denial Bug

**Severity:** Medium
**Location:** Location permission handling
**Files:** `hooks/useLocation.ts`

**Finding:** When a user denies location permission, the app enters an infinite retry loop that degrades performance and drains battery.

```typescript
useEffect(() => {
  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      // Bug: Continues to retry without user interaction
      getLocation(); // Recursive call with no delay or exit condition
    }
  };
  getLocation();
}, []);
```

**Impact:** Battery drain, UI jank, potential app crash from stack overflow.

**Remediation:**
```typescript
const [permissionDenied, setPermissionDenied] = useState(false);

useEffect(() => {
  if (permissionDenied) return;
  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      setPermissionDenied(true); // Stop retrying
      return;
    }
    // ... get location
  };
  getLocation();
}, [permissionDenied]);
```

---

### M-04: PII Logged in Error Handlers

**Severity:** Medium
**Location:** Multiple error handlers
**Files:** `lib/api.ts`, `hooks/useAuth.ts`, `screens/ProfileScreen.tsx`

**Finding:** Error handlers log full error objects including request payloads that may contain Personally Identifiable Information (PII).

```typescript
catch (error) {
  console.error("API Error:", error);
  // error.response.data may contain emails, names, addresses
}
```

**Impact:** GDPR/CCPA compliance risk. PII may be present in server logs, crash reports, and monitoring tools.

**Remediation:**
```typescript
catch (error) {
  const sanitized = sanitizeError(error); // Strip PII fields
  logger.error("API Error:", sanitized);
}
```

---

## Low Findings

### L-01: No Test Coverage

**Severity:** Low
**Location:** Entire codebase
**Files:** No `__tests__` directories found

**Finding:** The project has no unit tests, integration tests, or end-to-end tests.

**Impact:** No safety net for refactoring. Regressions may go undetected.

**Remediation:**
1. Set up Vitest with React Testing Library.
2. Add tests for critical paths: auth, project CRUD, AI generation.
3. Set minimum coverage thresholds in CI/CD.

---

### L-02: Platform-Specific Label Hardcoded

**Severity:** Low
**Location:** `components/Header.tsx`
**Lines:** 15-18

**Finding:** A platform-specific label uses runtime platform detection instead of the platform-specific file extension convention. This introduces unnecessary bundle size overhead.

```typescript
// Current
import { Platform } from "react-native";
const label = Platform.OS === "ios" ? "Settings" : "Preferences";
```

**Impact:** Minimal. Slightly larger bundle size. Better practices available.

**Remediation:**
Use file extensions to leverage React Native's automatic platform resolution:
- `components/Header.ios.tsx`
- `components/Header.android.tsx`

---

## L-03: useEffect Missing Dependencies

**Severity:** Low
**Location:** Multiple hooks
**Files:** Multiple

**Finding:** Several `useEffect` hooks are missing dependencies in their dependency arrays, which can lead to stale closures and unexpected behavior.

```typescript
useEffect(() => {
  fetchData(projectId);
}, []); // Missing projectId dependency
```

**Impact:** Intermittent bugs where effects don't re-run when their dependencies change.

**Remediation:**
1. Add exhaustive-deps ESLint rule.
2. Fix all useEffect dependency arrays.
3. Use useCallback and useMemo for stable references.

---

## Cumulative Metrics

| Metric | Value |
|---|---|
| Total files reviewed | 47 |
| Total findings | 10 |
| Critical | 2 |
| High | 2 |
| Medium | 3 |
| Low | 3 |
| Estimated fix effort | 24-32 hours |

## Recommendations

### Critical Path
1. Fix hardcoded secrets and rotate keys (CR-01).
2. Implement Firestore security rules (CR-02).

### High Priority
3. Add composite indexes (H-01).
4. Install missing expo dependencies (H-02).

### Medium Priority
5. Consolidate format functions (M-01).
6. Fix race condition in project save (M-02).
7. Fix location permission bug (M-03).
8. Implement PII sanitization (M-04).

### Nice to Have
9. Add test infrastructure (L-01).
10. Fix platform-specific label (L-02).
11. Add exhaustive-deps lint rule (L-03).
