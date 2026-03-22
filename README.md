# Houston Home Inventory

A modern web application for displaying Houston area new home inventory with search, filters, and community pages.

## Features

- **1,013+ Homes** from 136 communities across Houston metro area
- **Community-Specific Images** from Zillow, builder websites, and Realtor.com
- **Search & Filter** by community, builder, city, price, bedrooms, and availability
- **Community Detail Pages** showing all homes in each community
- **Responsive Design** works on desktop, tablet, and mobile
- **Weekly Data Refresh** capability

## Data Refresh Instructions

### Manual Refresh

To update the data from a new spreadsheet:

```bash
# Option 1: Use default path
python scripts/refresh_data.py

# Option 2: Specify path to new Excel file
python scripts/refresh_data.py /path/to/new_inventory.xlsx
```

### Automated Weekly Refresh (Linux/Mac)

1. Make the script executable:
```bash
chmod +x scripts/refresh_data.py
```

2. Add to crontab for weekly updates (every Monday at 9 AM):
```bash
crontab -e
```

Add this line:
```
0 9 * * 1 cd /path/to/app && python3 scripts/refresh_data.py >> /var/log/home_inventory_refresh.log 2>&1
```

### Automated Weekly Refresh (Windows)

1. Create a batch file `refresh.bat`:
```batch
@echo off
cd C:\path\to\app
python scripts\refresh_data.py
```

2. Use Windows Task Scheduler:
   - Open Task Scheduler
   - Create Basic Task
   - Name: "Home Inventory Weekly Refresh"
   - Trigger: Weekly (Monday at 9:00 AM)
   - Action: Start a program
   - Program: `C:\path\to\refresh.bat`

### After Refresh

After running the refresh script:

1. Rebuild the website:
```bash
npm run build
```

2. Redeploy to your hosting platform

## Excel File Format

The script expects the Excel file to have:
- Header row at row 14 (index 13)
- Columns: Community, Price, Sq/Ft, Builder, Phone, Stories, Beds, Baths, Garage, Completion, Address, City, Zip Code, ISD, Elementary, Middle, High School

## Community Images

Community images are sourced from:
- **Zillow** - Community pages and listings
- **Builder Websites** - Coventry Homes, Meritage Homes, DRB Homes, etc.
- **Realtor.com** - Community photos
- **Highland Homes** - Community renderings

To add more community images, edit the `communityImages` object in `src/App.tsx`.

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deployment

The `dist` folder contains the built website. Deploy this folder to any static hosting service.

## File Structure

```
app/
├── public/
│   └── homes_data.json          # Generated data file
├── scripts/
│   └── refresh_data.py          # Data refresh script
├── src/
│   ├── App.tsx                  # Main application
│   ├── components/              # UI components
│   └── ...
├── dist/                        # Built website
└── README.md
```

## Last Updated

Data last refreshed: See the "Updated" timestamp in the website header.
