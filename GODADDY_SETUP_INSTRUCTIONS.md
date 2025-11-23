# GoDaddy Domain Setup Instructions

## Step 1: Validate SSL Certificate (REQUIRED FIRST)

Before we can use your custom domain, you must validate ownership by adding a DNS record in GoDaddy.

### DNS Validation Record for SSL Certificate

1. **Login to GoDaddy**: Go to https://dcc.godaddy.com/
2. **Navigate to DNS Management**:
   - Find your domain **andresosorioperitajes.com**
   - Click on the domain name
   - Click on "DNS" or "Manage DNS"

3. **Add CNAME Record for Certificate Validation**:
   - Click "Add" or "Add Record"
   - Select "CNAME" as the record type
   - Fill in the following details:

   | Field | Value |
   |-------|-------|
   | **Type** | CNAME |
   | **Name** | `_214cb15e14a7f7d16d62c118160dc0db` |
   | **Value** | `_a9781b70b52896e429a54dcfa6bb7c19.jkddzztszm.acm-validations.aws.` |
   | **TTL** | 600 (or default) |

   ⚠️ **IMPORTANT**:
   - Remove the `.andresosorioperitajes.com.` part from the Name field if GoDaddy adds it automatically
   - Just enter: `_214cb15e14a7f7d16d62c118160dc0db`
   - Make sure the Value ends with a period (`.`)

4. **Save the Record** and wait 5-10 minutes for DNS propagation

### Check Certificate Validation Status

After adding the DNS record, we'll check if AWS has validated your certificate:

```bash
aws acm describe-certificate \
  --certificate-arn arn:aws:acm:us-east-1:593922335145:certificate/3f9bc97d-2cef-4731-a947-dba2bb74bca2 \
  --region us-east-1 \
  --query "Certificate.Status" \
  --output text
```

**Wait until the status shows "ISSUED" before proceeding to Step 2.**

---

## Step 2: Configure Domain to Point to CloudFront (AFTER CERTIFICATE IS VALIDATED)

Once the SSL certificate is validated (Status: ISSUED), add this record to point your domain to CloudFront:

1. **Return to GoDaddy DNS Management** for andresosorioperitajes.com

2. **Add A Record with Alias** (if GoDaddy supports ALIAS/ANAME):

   | Field | Value |
   |-------|-------|
   | **Type** | A (or ALIAS/ANAME if available) |
   | **Name** | @ (for root domain) |
   | **Value** | We'll provide this after CloudFormation update |
   | **TTL** | 600 |

   **OR if GoDaddy doesn't support ALIAS for root domain:**

3. **Contact Support or Use Forwarding**:
   - GoDaddy sometimes doesn't allow ALIAS records for root domains
   - You may need to use GoDaddy's domain forwarding feature temporarily
   - Alternative: Use CNAME for @ pointing to CloudFront (if allowed)

---

## Important Notes

### DNS Propagation Time
- DNS changes can take 5-60 minutes to propagate globally
- Certificate validation typically takes 5-10 minutes after DNS record is added
- Some regions may take longer (up to 48 hours in rare cases)

### Testing Your Setup

After everything is configured, test your domain:

```bash
# Check if DNS is resolving
dig andresosorioperitajes.com

# Test HTTPS
curl -I https://andresosorioperitajes.com
```

### Current Status

✅ **Completed:**
- SSL certificate requested in AWS Certificate Manager
- Certificate ARN: `arn:aws:acm:us-east-1:593922335145:certificate/3f9bc97d-2cef-4731-a947-dba2bb74bca2`

⏳ **Waiting for you:**
- Add DNS validation CNAME record to GoDaddy (Step 1)

⏳ **Next steps (after validation):**
- Update CloudFormation to use custom domain
- Add A record in GoDaddy to point to CloudFront
- Test the domain

---

## Troubleshooting

### Certificate not validating?
- Make sure the CNAME record is exactly as specified
- Check for typos in Name and Value fields
- Wait at least 10 minutes after adding the record
- Use `dig` or `nslookup` to verify the CNAME exists:
  ```bash
  dig _214cb15e14a7f7d16d62c118160dc0db.andresosorioperitajes.com CNAME
  ```

### GoDaddy not accepting the record?
- Some GoDaddy interfaces are picky about trailing dots
- Try with and without the trailing dot in the Value field
- Make sure you're editing the correct domain

### Domain not resolving after setup?
- Clear your browser cache
- Try accessing in incognito/private mode
- Wait up to 24 hours for full DNS propagation
- Check CloudFront distribution has the custom domain added

---

## Next: After Adding DNS Validation Record

Once you've added the CNAME record to GoDaddy for certificate validation, let me know and I'll:
1. Check if the certificate is validated
2. Update CloudFormation to use your custom domain
3. Provide the final DNS A record configuration
