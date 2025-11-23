#!/bin/bash

export AWS_PROFILE="johnosorio"

# AWS Deployment Script

set -e # Exit immediately if a command exits with a non-zero status.

# Configuration
STACK_NAME="andresosorio-com-stack"
REGION="us-east-1"
TEMPLATE_FILE="cloudformation.yaml"
FRONTEND_DIR="dist"
LAMBDA_DIR="aws-lambda-function"
CONTACT_MODAL_FILE="src/components/ContactModal.tsx"

echo "========================================"
echo "AWS Deployment for andresosorioperitajes.com"
echo "========================================"

# Step 1: Deploy CloudFormation stack
echo "Step 1: Deploying CloudFormation stack..."
aws cloudformation deploy \
  --profile johnosorio \
  --template-file $TEMPLATE_FILE \
  --stack-name $STACK_NAME \
  --capabilities CAPABILITY_NAMED_IAM \
  --region $REGION

# Step 2: Get API Gateway endpoint
echo "\nStep 2: Getting API Gateway endpoint..."
API_GATEWAY_URL=$(aws cloudformation describe-stacks \
  --profile johnosorio \
  --stack-name $STACK_NAME \
  --query "Stacks[0].Outputs[?OutputKey=='ApiGatewayInvokeURL'].OutputValue" \
  --output text \
  --region $REGION)

if [ -z "$API_GATEWAY_URL" ]; then
  echo "Error: Could not get API Gateway endpoint."
  exit 1
fi

echo "  API Gateway URL: $API_GATEWAY_URL"

# Step 3: Update frontend with API Gateway endpoint
echo "\nStep 3: Updating frontend with API Gateway endpoint..."
# Check if ContactModal.tsx exists before attempting to modify
if [ -f "$CONTACT_MODAL_FILE" ]; then
  sed -i.bak "s|const CLOUD_FUNCTION_URL = \"https://<API_GATEWAY_ID>.execute-api.<REGION>.amazonaws.com/prod/submit\";|const CLOUD_FUNCTION_URL = \"$API_GATEWAY_URL/submit\";|g" $CONTACT_MODAL_FILE
  rm $CONTACT_MODAL_FILE.bak
  echo "  Frontend updated."
else
  echo "  ContactModal.tsx not found, skipping update."
fi


# Step 4: Install dependencies
echo "\nStep 4: Installing dependencies..."
echo "  Installing frontend dependencies with npm..."
npm install
echo "  Installing Lambda dependencies..."
cd $LAMBDA_DIR
npm install
cd ..
echo "  Dependencies installed."

# Step 5: Build frontend
echo "\nStep 5: Building frontend..."
npm run build
echo "  Frontend built."

# Step 6: Upload frontend to S3
echo "\nStep 6: Uploading frontend to S3..."
BUCKET_NAME=$(aws cloudformation describe-stacks \
  --profile johnosorio \
  --stack-name $STACK_NAME \
  --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue" \
  --output text \
  --region $REGION)

if [ -z "$BUCKET_NAME" ]; then
  echo "Error: Could not get S3 bucket name."
  exit 1
fi

aws s3 sync $FRONTEND_DIR s3://$BUCKET_NAME/ --profile johnosorio
echo "  Frontend uploaded."

# Step 7: Update Lambda function code
echo "\nStep 7: Updating Lambda function code..."
LAMBDA_FUNCTION_NAME=$(aws cloudformation describe-stacks \
  --profile johnosorio \
  --stack-name $STACK_NAME \
  --query "Stacks[0].Outputs[?OutputKey=='LambdaFunctionName'].OutputValue" \
  --output text \
  --region $REGION)

if [ -z "$LAMBDA_FUNCTION_NAME" ]; then
  echo "Error: Could not get Lambda function name."
  exit 1
fi

cd $LAMBDA_DIR
zip -r function.zip .
aws lambda update-function-code \
  --profile johnosorio \
  --function-name $LAMBDA_FUNCTION_NAME \
  --zip-file fileb://function.zip \
  --region $REGION
rm function.zip
cd ..
echo "  Lambda function updated."

# Step 8: Get CloudFront Distribution ID
echo "\nStep 8: Getting CloudFront Distribution ID..."
CLOUDFRONT_DOMAIN=$(aws cloudformation describe-stacks \
  --profile johnosorio \
  --stack-name $STACK_NAME \
  --query "Stacks[0].Outputs[?OutputKey=='CloudFrontDomainName'].OutputValue" \
  --output text \
  --region $REGION)

if [ -z "$CLOUDFRONT_DOMAIN" ]; then
  echo "Error: Could not get CloudFront domain."
  exit 1
fi

DISTRIBUTION_ID=$(aws cloudfront list-distributions \
  --profile johnosorio \
  --query "DistributionList.Items[?DomainName=='$CLOUDFRONT_DOMAIN'].Id" \
  --output text \
  --region $REGION)

if [ -z "$DISTRIBUTION_ID" ]; then
  echo "Error: Could not get CloudFront distribution ID."
  exit 1
fi

echo "  CloudFront Distribution ID: $DISTRIBUTION_ID"

# Step 9: Invalidate CloudFront cache
echo "\nStep 9: Invalidating CloudFront cache..."
INVALIDATION_ID=$(aws cloudfront create-invalidation \
  --profile johnosorio \
  --distribution-id $DISTRIBUTION_ID \
  --paths "/*" \
  --query "Invalidation.Id" \
  --output text \
  --region $REGION)

echo "  Cache invalidation created: $INVALIDATION_ID"
echo "  CloudFront cache will be refreshed in 1-5 minutes."

# Step 10: Verify domain configuration
echo "\nStep 10: Verifying domain configuration..."
CUSTOM_DOMAIN=$(aws cloudfront get-distribution \
  --profile johnosorio \
  --id $DISTRIBUTION_ID \
  --query "Distribution.DistributionConfig.Aliases.Items[0]" \
  --output text \
  --region $REGION)

if [ "$CUSTOM_DOMAIN" = "andresosorioperitajes.com" ]; then
  echo "  ✓ Custom domain verified: $CUSTOM_DOMAIN"
else
  echo "  ⚠ Warning: Custom domain not configured or different: $CUSTOM_DOMAIN"
fi

echo "\n========================================"
echo "DEPLOYMENT SUCCESSFUL!"
echo "========================================"
echo ""
echo "Your site is accessible at:"
echo "  • Custom Domain:    https://andresosorioperitajes.com"
echo "  • CloudFront URL:   https://$CLOUDFRONT_DOMAIN"
echo ""
echo "Note: CloudFront cache invalidation is in progress."
echo "      Changes will be visible in 1-5 minutes."
echo ""
