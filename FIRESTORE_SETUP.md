# Firestore Configuration Guide

## Issue
The backend is failing with "5 NOT_FOUND" error because **Firestore is not enabled** in your Firebase project.

## Solution

### Option 1: Enable Firestore in Firebase Console (Recommended)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **oppurtunest-504a5**
3. In the left sidebar, click **Firestore Database**
4. Click **Create Database**
5. Choose:
   - **Production mode** (or Start in Test Mode if you want lenient security)
   - Region: **us-central1** (or closest to you)
6. Click **Create**
7. Wait for Firestore to initialize (2-3 minutes)
8. Test your backend again with the endpoint: `GET http://localhost:5000/api/firestore-test`

### Option 2: Use Local Database Alternative (Temporary)

If you want to test immediately without Firestore, we can implement a local JSON-file or SQLite database.

## Firestore Project Details

Your Firebase project ID: **oppurtunest-504a5**
Service Account: **firebase-adminsdk-fbsvc@oppurtunest-504a5.iam.gserviceaccount.com**

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Firestore shows "5 NOT_FOUND" | Enable Firestore Database in Firebase Console |
| Permission denied error | Ensure service account has "Firestore Database User" role |
| Collection doesn't exist | Collections are created automatically on first write |
| Region/location error | Make sure project's default location is set in Cloud Firestore |

## Testing After Setup

Once Firestore is enabled:
```
curl http://localhost:5000/api/firestore-test
```

You should see:
```json
{
  "status": "OK",
  "message": "Firestore is working correctly",
  "collections": []
}
```

## Need Help?

Check Firebase Documentation:
- [Enable Firestore](https://firebase.google.com/docs/firestore/quickstart)
- [Service Account Setup](https://firebase.google.com/docs/firestore/client/download-admin-sdk)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security)
