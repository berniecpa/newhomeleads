#!/usr/bin/env python3
"""
Data Refresh Script for Houston Home Inventory

This script updates the homes_data.json file from a new Excel spreadsheet.
Run this script weekly or whenever the spreadsheet is updated.

Usage:
    python refresh_data.py [path_to_excel_file]
    
If no path is provided, it will look for the file in the upload folder.
"""

import pandas as pd
import json
import sys
import os
from datetime import datetime
from pathlib import Path

def safe_int(val):
    """Safely convert value to integer"""
    if pd.notna(val):
        try:
            return int(float(str(val).replace(',', '').strip()))
        except (ValueError, TypeError):
            return 0
    return 0

def process_excel_file(excel_path):
    """Process Excel file and return homes data"""
    print(f"Processing: {excel_path}")
    
    # Read Excel file - header is on row 14 (index 13)
    df = pd.read_excel(excel_path, header=13)
    df.columns = df.columns.str.strip()
    
    print(f"Found {len(df)} rows in spreadsheet")
    
    # Convert to records
    homes_data = []
    for idx, row in df.iterrows():
        home = {
            "id": idx,
            "community": str(row.get('Community', '')).strip() if pd.notna(row.get('Community')) else '',
            "price": safe_int(row.get('Price')),
            "sqft": safe_int(row.get(' \xa0Sq/Ft ')),
            "builder": str(row.get('Builder', '')).strip() if pd.notna(row.get('Builder')) else '',
            "phone": str(row.get('Phone', '')).strip() if pd.notna(row.get('Phone')) else '',
            "stories": str(row.get('Stories', '')).strip() if pd.notna(row.get('Stories')) else '',
            "beds": str(row.get('Beds', '')).strip() if pd.notna(row.get('Beds')) else '',
            "baths": str(row.get('Baths', '')).strip() if pd.notna(row.get('Baths')) else '',
            "garage": str(row.get('Garage', '')).strip() if pd.notna(row.get('Garage')) else '',
            "completion": str(row.get('Completion', '')).strip() if pd.notna(row.get('Completion')) else '',
            "address": str(row.get('Address', '')).strip() if pd.notna(row.get('Address')) else '',
            "city": str(row.get('City', '')).strip() if pd.notna(row.get('City')) else '',
            "zipCode": str(row.get('Zip Code', '')).strip() if pd.notna(row.get('Zip Code')) else '',
            "isd": str(row.get('ISD', '')).strip() if pd.notna(row.get('ISD')) else '',
            "elementary": str(row.get('Elementary', '')).strip() if pd.notna(row.get('Elementary')) else '',
            "middle": str(row.get('Middle', '')).strip() if pd.notna(row.get('Middle')) else '',
            "highSchool": str(row.get('High School', '')).strip() if pd.notna(row.get('High School')) else ''
        }
        homes_data.append(home)
    
    return homes_data

def save_data(homes_data, output_path):
    """Save homes data to JSON file"""
    with open(output_path, 'w') as f:
        json.dump(homes_data, f, indent=2)
    print(f"Saved {len(homes_data)} homes to {output_path}")

def generate_stats(homes_data):
    """Generate statistics about the data"""
    communities = set(h['community'] for h in homes_data if h['community'])
    builders = set(h['builder'] for h in homes_data if h['builder'])
    cities = set(h['city'] for h in homes_data if h['city'])
    
    prices = [h['price'] for h in homes_data if h['price'] > 0]
    avg_price = sum(prices) / len(prices) if prices else 0
    
    print("\n=== Statistics ===")
    print(f"Total Homes: {len(homes_data)}")
    print(f"Unique Communities: {len(communities)}")
    print(f"Unique Builders: {len(builders)}")
    print(f"Unique Cities: {len(cities)}")
    print(f"Average Price: ${avg_price:,.0f}" if avg_price > 0 else "Average Price: N/A")
    print(f"Price Range: ${min(prices):,} - ${max(prices):,}" if prices else "Price Range: N/A")
    print("==================\n")

def main():
    # Get script directory
    script_dir = Path(__file__).parent.absolute()
    app_dir = script_dir.parent
    
    # Default paths
    default_excel_path = app_dir.parent.parent / "upload" / "03-12-2026_Houston Inventory_AGENT.xlsx"
    output_path = app_dir / "public" / "homes_data.json"
    
    # Check for command line argument
    if len(sys.argv) > 1:
        excel_path = Path(sys.argv[1])
    else:
        excel_path = default_excel_path
    
    # Verify file exists
    if not excel_path.exists():
        print(f"Error: Excel file not found at {excel_path}")
        print(f"\nUsage: python refresh_data.py [path_to_excel_file]")
        print(f"Or place the Excel file at: {default_excel_path}")
        sys.exit(1)
    
    print(f"\n{'='*50}")
    print(f"Houston Home Inventory - Data Refresh")
    print(f"{'='*50}")
    print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"Source: {excel_path}")
    print(f"Output: {output_path}")
    print(f"{'='*50}\n")
    
    try:
        # Process the Excel file
        homes_data = process_excel_file(excel_path)
        
        # Generate statistics
        generate_stats(homes_data)
        
        # Save to JSON
        save_data(homes_data, output_path)
        
        # Also copy to dist if it exists
        dist_path = app_dir / "dist" / "homes_data.json"
        if dist_path.parent.exists():
            save_data(homes_data, dist_path)
        
        print(f"\n{'='*50}")
        print("Data refresh completed successfully!")
        print(f"{'='*50}\n")
        
        return 0
        
    except Exception as e:
        print(f"\nError: {str(e)}")
        import traceback
        traceback.print_exc()
        return 1

if __name__ == "__main__":
    sys.exit(main())
