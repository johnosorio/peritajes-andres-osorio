# Update GoDaddy Nameservers to AWS Route 53

## ✅ What We've Done
- Created Route 53 hosted zone for andresosorioperitajes.com
- Configured DNS A record (ALIAS) pointing to CloudFront
- Your SSL certificate is ready and configured

## 🔧 What You Need to Do Now

Update the nameservers in GoDaddy to point to AWS Route 53. This will fix the SSL certificate error.

### Step-by-Step Instructions:

#### 1. Login to GoDaddy
Go to: https://dcc.godaddy.com/

#### 2. Find Your Domain
- Locate **andresosorioperitajes.com** in your domains list
- Click on the domain name

#### 3. Navigate to Nameservers
- Look for "Nameservers" section (usually under DNS settings)
- Click "Change" or "Manage"

#### 4. Select "Custom Nameservers"
- Choose "I'll use my own nameservers" or "Custom"
- You'll need to enter 4 nameservers

#### 5. Enter These AWS Nameservers:

```
ns-1741.awsdns-25.co.uk
ns-764.awsdns-31.net
ns-1212.awsdns-23.org
ns-320.awsdns-40.com
```

**Copy and paste each one exactly as shown above.**

#### 6. Save Changes
- Click "Save" or "Update Nameservers"
- GoDaddy may show a warning about losing email/forwarding - this is normal

---

## ⏱️ DNS Propagation Time

After updating nameservers:
- **Initial propagation**: 15-30 minutes
- **Full global propagation**: Up to 24-48 hours
- **Most regions**: 1-4 hours

Your site should start working with SSL within 15-30 minutes.

---

## 🧪 Testing After Update

### Check DNS Propagation:
```bash
# Check if nameservers updated
dig NS andresosorioperitajes.com +short

# Should show the AWS nameservers
```

### Check if domain resolves to CloudFront:
```bash
# Check A record
dig andresosorioperitajes.com +short

# Should show CloudFront IPs
```

### Test SSL Certificate:
```bash
# Test HTTPS
curl -I https://andresosorioperitajes.com

# Should return HTTP 200 with CloudFront headers
```

### Browser Test:
Simply visit: **https://andresosorioperitajes.com**

You should see:
- ✅ Secure padlock icon
- ✅ Valid SSL certificate
- ✅ Your website loads correctly

---

## 📊 Current Configuration

**Domain**: andresosorioperitajes.com
**Route 53 Hosted Zone ID**: Z040414019ZTDXWOH7YXP
**CloudFront Distribution**: din6ufbx6v9f2.cloudfront.net
**SSL Certificate**: Valid (ACM)
**DNS Record Type**: A (ALIAS) to CloudFront

---

## ⚠️ Important Notes

### What happens to your domain registration?
- **Your domain stays registered with GoDaddy** ✅
- You're only changing the DNS nameservers
- GoDaddy still handles domain renewal and registration
- AWS Route 53 only handles DNS (routing traffic)

### What happens to email?
- If you have email through GoDaddy, you may need to add MX records in Route 53
- Let me know if you need email configured

### Cost
- Route 53 Hosted Zone: **$0.50/month**
- DNS queries: **$0.40 per million queries** (very cheap)
- Usually costs less than $1/month total

---

## 🆘 Troubleshooting

### SSL error persists after 30 minutes?
- Clear your browser cache
- Try incognito/private browsing mode
- Check nameservers with: `dig NS andresosorioperitajes.com +short`
- If nameservers still show GoDaddy (ns75, ns76), wait longer or check GoDaddy settings

### Can't find nameserver settings in GoDaddy?
- Look for "DNS Management" or "Advanced DNS"
- Some GoDaddy plans hide nameserver settings
- You may need to contact GoDaddy support

### Domain not resolving after 24 hours?
- Verify nameservers are exactly as provided
- Check for typos
- Let me know and I'll help troubleshoot

---

## 📞 Next Steps

1. ✅ Update nameservers in GoDaddy (now)
2. ⏳ Wait 15-30 minutes
3. 🧪 Test https://andresosorioperitajes.com
4. ✅ Confirm it works with SSL!

**After you update the nameservers, let me know and I'll help verify everything is working correctly!**
