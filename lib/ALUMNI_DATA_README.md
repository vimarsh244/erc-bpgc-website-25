# Alumni Data Management Guide

This guide explains how to maintain and update the ERC alumni data for the website.

## File Structure

### Alumni Data File
**Location:** `/lib/alumni-data.ts`

This file contains all alumni information from batch 2006 (founding batch) to batch 2020.

### Alumni Images
**Location:** `/public/img/people/`

All alumni profile pictures should be stored here. The directory structure is:
```
/public/img/people/
├── [name_surname].jpg/jpeg/png  # Individual alumni photos
├── 2022_batch/                  # Current team photos in subdirectory
└── placeholder.jpeg             # Default image for missing photos
```

## Data Structure

Each alumni member follows this TypeScript interface:

```typescript
interface AlumniMember {
  name: string          // Full name
  role?: string         // Position held in ERC (e.g., "Chief Coordinator 2020-2021")
  position?: string     // Current position/achievement
  image: string         // Path to image relative to /public
  linkedin?: string     // LinkedIn profile URL
  website?: string      // Personal website/portfolio URL
  batch: number         // Graduation year
}
```

### Example Entry

```typescript
{
  name: "Atharva Ghotavadekar",
  role: "Chief Coordinator 2022-2023",
  position: "Thesis at CTU, Prague",
  image: "/img/people/atharva_ghotavadekar.jpg",
  linkedin: "https://www.linkedin.com/in/atharva-g",
  batch: 2020,
}
```

## How to Add New Alumni

### Step 1: Prepare the Image
1. Obtain a professional photo of the alumni (preferably square aspect ratio)
2. Rename the file to `firstname_lastname.jpg` (use lowercase and underscores)
3. Place the image in `/public/img/people/`

### Step 2: Add Data Entry
1. Open `/lib/alumni-data.ts`
2. Find the section for the appropriate batch year
3. Add a new entry following the data structure above
4. Maintain alphabetical or role-based ordering within each batch

### Step 3: Verify
1. Check that the image path is correct
2. Ensure all URLs (LinkedIn, website) are valid
3. Run the development server to preview the changes

## How to Update Current Team to Alumni

When a batch graduates and becomes alumni:

1. **Move their data:**
   - Copy entries from `/app/team/page.tsx` (currentTeam array)
   - Add them to `/lib/alumni-data.ts` under the appropriate batch year
   - Include their graduation batch number

2. **Update their positions:**
   - Add their current job/research position
   - Keep their ERC role for historical reference

3. **Images:**
   - Images can stay in their current location (`/public/img/people/`)
   - Or organize into batch subdirectories if preferred

## Batch Organization

Alumni are organized by their **graduation year** (batch), not the year they joined. For example:
- Batch 2020 = Students who graduated in 2020
- Batch 2006 = Founding members who graduated in 2006

## UI Display

The alumni are displayed on the Team page (`/app/team/page.tsx`) in a tabbed interface:
- Each tab represents a graduation year
- Alumni are shown in a responsive grid (4 columns on desktop)
- Cards display: photo, name, ERC role, current position, and social links

## Image Guidelines

### Recommended Specifications:
- **Aspect Ratio:** 1:1 (square)
- **Resolution:** 350x350px minimum, 800x800px optimal
- **Format:** JPEG or PNG
- **File Size:** Keep under 500KB for optimal loading

### Missing Images:
If an alumni photo is not available, use:
```typescript
image: "/img/people/placeholder.jpeg"
```

## Best Practices

1. **Consistency:** Use the same naming convention for all files
2. **Accuracy:** Verify all information with the alumni before publishing
3. **Updates:** Keep positions current - update when alumni change jobs/roles
4. **Privacy:** Only include information that alumni have approved for public display
5. **Maintenance:** Review and update alumni information annually

## Common Tasks

### Adding a New Batch Year

When adding a new batch year to the alumni section:

1. Add entries to `/lib/alumni-data.ts` with the new batch number
2. Update the tabs in `/app/team/page.tsx`:
   ```tsx
   {[2021, 2020, 2019, ...].map((year) => (
     // Tab content
   ))}
   ```

### Bulk Updates

For bulk updates (e.g., updating many LinkedIn profiles):
1. Create a backup of `alumni-data.ts`
2. Use search and replace carefully
3. Test thoroughly before committing

### Fixing Broken Images

If images aren't displaying:
1. Check the file path in `alumni-data.ts`
2. Verify the image exists in `/public/img/people/`
3. Check file name matches exactly (case-sensitive)
4. Ensure file extension is correct (.jpg vs .jpeg)

## Migration Notes

The alumni data was migrated from the old Jekyll website (`old_website/erc-bpgc.github.io/about_us.md`) to this structured format for better maintainability and scalability.

Original data sources:
- Old website: `/old_website/erc-bpgc.github.io/about_us.md`
- Images: `/public/img/people/` (already organized)

## Future Improvements

Consider these enhancements:
- [ ] Add search functionality for alumni
- [ ] Filter by role (Chief Coordinator, Technical Head, etc.)
- [ ] Add batch statistics and highlights
- [ ] Create an alumni directory with advanced filtering
- [ ] Add email addresses (with privacy controls)
- [ ] Integration with a CMS for easier updates

## Support

For questions or issues with alumni data:
- Contact the current ERC webmaster or technical team
- Reference this documentation
- Check the git history for examples of previous updates
