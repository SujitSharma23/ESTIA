# Task: Clickable Author Profiles in Notes

## Plan

### Step 1: Create mock user data
- [ ] Create `src/data/users.ts` with user profiles for different authors

### Step 2: Add route for user profiles
- [ ] Update `src/App.tsx` to add route `/profile/:userId`

### Step 3: Create UserProfile component
- [ ] Create `src/pages/UserProfile.tsx` with social media-style profile
- [ ] Reuse Profile.tsx structure with "Follow" and "Message" buttons
- [ ] Show user's notes, achievements, and stats

### Step 4: Update Notes.tsx
- [ ] Make author names clickable with Link component
- [ ] Navigate to `/profile/{authorName}` when clicked

### Step 5: Test the feature
- [ ] Verify clicking author shows their profile
- [ ] Verify profile displays correctly with all sections

## Status

### Completed
- [x] Create mock user data (`src/data/users.ts`)
- [x] Add route for user profiles (`src/App.tsx`)
- [x] Create UserProfile component (`src/pages/UserProfile.tsx`)
- [x] Make author names clickable in Notes (`src/pages/Notes.tsx`)

### In Progress
-

### Pending
- [ ] Test the feature

