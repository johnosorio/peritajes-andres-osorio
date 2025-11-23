#!/bin/bash

export AWS_PROFILE="johnosorio"

# AWS Undeployment Script

set -e # Exit immediately if a command exits with a non-zero status. 

# Configuration
STACK_NAME="andresosorio-com-stack"
REGION="us-east-1"

echo "========================================"
echo "AWS Undeployment for andresosorioperitajes.com"
echo "========================================"

# Step 1: Get bucket name from CloudFormation stack
echo "Step 1: Getting S3 bucket name..."
BUCKET_NAME=$(aws cloudformation describe-stacks \
  --profile johnosorio \
  --stack-name $STACK_NAME \
  --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue" \
  --output text \
  --region $REGION)

if [ -z "$BUCKET_NAME" ]; then
  echo "Error: Could not get S3 bucket name. The stack might not exist or has been deleted."
  # By popular demand, we will proceed to attempt to delete the stack anyway
  # exit 1
fi

# Step 2: Empty S3 bucket
echo "\nStep 2: Emptying S3 bucket..."
if [ -n "$BUCKET_NAME" ]; then
  aws s3 rm s3://$BUCKET_NAME --recursive --profile johnosorio
  echo "  S3 bucket emptied."
else
  echo "  Skipping S3 bucket cleanup as bucket name could not be retrieved."
fi

# Step 3: Delete CloudFormation stack
echo "\nStep 3: Deleting CloudFormation stack..."
aws cloudformation delete-stack \
  --profile johnosorio \
  --stack-name $STACK_NAME \
  --region $REGION
echo "  CloudFormation stack deletion initiated."

# Step 4: Wait for stack deletion to complete
echo "\nStep 4: Waiting for stack deletion to complete..."
aws cloudformation wait stack-delete-complete \
  --profile johnosorio \
  --stack-name $STACK_NAME \
  --region $REGION
echo "  CloudFormation stack deleted successfully."

echo "\n========================================"
echo "UNDEPLOYMENT SUCCESSFUL!"
echo "========================================"
