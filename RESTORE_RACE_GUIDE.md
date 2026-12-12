# How to Restore RAJAPUR Race Data

## Quick Steps

1. **Open the restore page**
   - Open `restore-rajapur-race.html` in your browser

2. **Click "Restore Race to Firebase"**
   - The button will restore all 219 entries to your Firebase database

3. **Wait for confirmation**
   - You'll see a success message
   - Automatically redirects to main app after 2 seconds

4. **Verify in main app**
   - The race should appear in your race dropdown
   - All 219 pigeons should be listed

## Race Details

- **Name:** RAJAPUR, NATORE 100 KM
- **Date:** November 27, 2025
- **Location:** RAJAPUR, NATORE
- **Distance:** 100 KM
- **Release Time:** 07:45
- **Visibility:** CLEAR
- **Season:** 2025/2026
- **Total Entries:** 219 pigeons
- **Returned:** 194 pigeons
- **Missing:** 20 pigeons
- **Registered (no time):** 5 pigeons

## What Gets Restored

All pigeon data including:
- Position
- Loft Name
- Ring Number
- Culture
- Distance (individual or race distance)
- Trapping Time
- Total Time
- Velocity
- Club Name

## Files Created

1. `restore-rajapur-race.html` - The restore interface
2. `rajapur-race-data.js` - Complete race data (219 entries)
3. `RESTORE_RACE_GUIDE.md` - This guide

## Troubleshooting

**If restore fails:**
1. Check Firebase connection (look for connection status indicator)
2. Make sure you're authenticated (sign in first)
3. Check browser console for errors
4. Try refreshing the page and clicking restore again

**If race appears but entries are missing:**
1. Open browser console (F12)
2. Check for any error messages
3. The script logs the race ID after successful restore

## Technical Details

The restore script:
- Uses your existing Firebase configuration
- Adds the race with all 219 entries in one operation
- Preserves all original data from the PDF
- Generates a unique race ID automatically

## After Restoration

Once restored, you can:
- View the race in the main app
- Search for pigeons by ring number
- Download PDF again
- Edit entries (if authenticated)
- Copy the race for future events

## Note

The delete button is now hidden, so you won't accidentally delete races again. Only you can delete races from the Firebase console.
