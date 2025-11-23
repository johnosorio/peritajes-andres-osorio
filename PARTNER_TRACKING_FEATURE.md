# Partner Tracking Feature

## Overview
The partner tracking system allows you to identify which partners are sending traffic to your website by capturing a `partner_locator` parameter from the URL and storing it with all form submissions.

## How It Works

### 1. URL Parameter Capture
When someone visits your site with a partner tracking code in the URL:
```
https://din6ufbx6v9f2.cloudfront.net/?partner_locator=PARTNER_123
```

The system automatically:
- Captures the `partner_locator` value from the URL
- Stores it in the browser's sessionStorage
- Makes it available throughout the user's session

### 2. Contact Form Submissions
When a user fills out the contact form ("Escríbenos y te contactamos"), the submission includes:
- Name
- Email
- Message
- **partner_locator** (automatically added)

### 3. Calendly Button Tracking
When a user clicks "Agenda una llamada ahora":
- The system sends an anonymous tracking submission to the database with:
  - Name: "Calendly Click"
  - Email: "calendly-redirect@tracking.com"
  - Message: "User clicked on 'Agenda una llamada ahora' button"
  - **partner_locator**: The partner code (if available)
- Then redirects the user to Calendly
- This happens silently in the background without blocking the redirect

### 4. Data Storage
All submissions are stored in DynamoDB with the following fields:
- `id`: Unique identifier (UUID)
- `name`: User's name or "Calendly Click"
- `email`: User's email or tracking email
- `message`: User's message or click description
- `partner_locator`: The partner tracking code (empty string if none)
- `timestamp`: ISO 8601 timestamp of submission

## Usage Examples

### Example 1: Partner sends traffic with tracking code
```
Partner shares link: https://din6ufbx6v9f2.cloudfront.net/?partner_locator=MARKETING_2024

User visits → partner_locator stored in session
User submits contact form → Stored in DB with partner_locator="MARKETING_2024"
```

### Example 2: Direct traffic (no partner code)
```
User visits: https://din6ufbx6v9f2.cloudfront.net/

No partner_locator in URL
User submits contact form → Stored in DB with partner_locator=""
```

### Example 3: Calendly click tracking
```
User visits with: https://din6ufbx6v9f2.cloudfront.net/?partner_locator=AFFILIATE_001

User clicks "Agenda una llamada ahora"
→ Anonymous tracking record saved with partner_locator="AFFILIATE_001"
→ User redirected to Calendly
```

## Viewing Partner Data

### Query DynamoDB for partner submissions:
```bash
# Get all submissions from a specific partner
aws dynamodb scan \
  --table-name contact-form-submissions \
  --filter-expression "partner_locator = :partner" \
  --expression-attribute-values '{":partner":{"S":"PARTNER_123"}}'

# Get all Calendly clicks
aws dynamodb scan \
  --table-name contact-form-submissions \
  --filter-expression "email = :email" \
  --expression-attribute-values '{":email":{"S":"calendly-redirect@tracking.com"}}'

# Get all submissions (including partner tracking)
aws dynamodb scan --table-name contact-form-submissions
```

## Technical Implementation

### Components Created/Modified:

1. **src/contexts/PartnerContext.tsx** (NEW)
   - React context for managing partner_locator state
   - Captures URL parameter on page load
   - Stores in sessionStorage for persistence

2. **src/App.tsx** (MODIFIED)
   - Wrapped application with PartnerProvider

3. **src/components/ContactModal.tsx** (MODIFIED)
   - Includes partner_locator in form submissions
   - Uses usePartner hook to access tracking code

4. **src/components/Hero.tsx** (MODIFIED)
   - Added handleCalendlyClick function
   - Sends anonymous tracking data on Calendly button click
   - Includes partner_locator in tracking data

5. **CloudFormation Lambda Function** (MODIFIED)
   - Updated to accept partner_locator field
   - Stores partner_locator in DynamoDB
   - Fixed to use crypto.randomUUID() instead of uuid package

## Partner Tracking Codes Best Practices

Recommended format for partner codes:
- Use uppercase letters and underscores
- Keep them short but descriptive
- Examples:
  - `SOCIAL_FB_2024`
  - `EMAIL_CAMPAIGN_Q1`
  - `AFFILIATE_PARTNER_001`
  - `GOOGLE_ADS_INSURANCE`
  - `BLOG_POST_SEGUROS`

## Testing

Test the feature by visiting:
```
https://din6ufbx6v9f2.cloudfront.net/?partner_locator=TEST_123
```

Then either:
1. Fill out the contact form, OR
2. Click "Agenda una llamada ahora"

Check DynamoDB to verify the tracking data was stored.
