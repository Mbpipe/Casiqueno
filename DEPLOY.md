# Deployment Instructions

## Step 1: Add the images

Save the following images to the `public/` folder:
- `Cover-Mentolado.png` - The album artwork
- `logo.png` - The Casiqueno logo

## Step 2: Preview locally

The dev server should already be running at http://localhost:3000

If not, run:
```bash
npm run dev
```

## Step 3: Push to GitHub

Option A - Push to existing aygralys repository:

```bash
# Add remote (replace with your actual repo URL)
git remote add origin https://github.com/aygralys/aygralys.github.io.git

# Push to a subdirectory approach (using subtree)
# Or create a new repo for this project:
```

Option B - Create a dedicated repo:

```bash
# Create new repo via GitHub CLI
gh repo create Casiqueno --public --source=. --push

# Then enable GitHub Pages in repo settings
```

Option C - Deploy to aygralys.github.io under /Labs/Casiqueno:

If you have an existing aygralys.github.io repo:

```bash
# Build the site
npm run build

# The output is in the ./out folder
# Copy the contents of ./out to your aygralys.github.io/Labs/Casiqueno folder
```

## Step 4: Configure GitHub Pages

1. Go to your repository settings
2. Navigate to "Pages"
3. Under "Build and deployment", select:
   - Source: "GitHub Actions" (recommended) or "Deploy from a branch"
4. The GitHub Actions workflow (`.github/workflows/deploy.yml`) will automatically build and deploy on push to main

## Notes

- The site is configured for the path `/Labs/Casiqueno` in production
- If deploying to a different path, update `next.config.js` and `app/layout.tsx`

