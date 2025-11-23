# AWS Deployment Permissions Guide

## Required IAM Permissions

This document describes the IAM permissions required to deploy the `grupoparrajimenez-com-stack` CloudFormation stack.

## Policy File

The complete IAM policy is available in: `iam-deployment-policy.json`

## How to Apply the Policy

### Option 1: Attach to an IAM User

1. Go to AWS IAM Console
2. Navigate to **Users** → Select your deployment user (`johnosorio`)
3. Click **Add permissions** → **Create inline policy**
4. Choose **JSON** tab
5. Copy and paste the contents of `iam-deployment-policy.json`
6. Name the policy: `CloudFormationDeploymentPolicy`
7. Click **Create policy**

### Option 2: Attach to an IAM Role

1. Go to AWS IAM Console
2. Navigate to **Roles** → Select or create your deployment role
3. Click **Add permissions** → **Create inline policy**
4. Choose **JSON** tab
5. Copy and paste the contents of `iam-deployment-policy.json`
6. Name the policy: `CloudFormationDeploymentPolicy`
7. Click **Create policy**

### Option 3: Create as a Managed Policy

```bash
aws iam create-policy \
  --policy-name GrupoParraJimenezDeploymentPolicy \
  --policy-document file://iam-deployment-policy.json

# Then attach to your user
aws iam attach-user-policy \
  --user-name johnosorio \
  --policy-arn arn:aws:iam::593922335145:policy/GrupoParraJimenezDeploymentPolicy
```

## Permissions Breakdown

The policy includes permissions for:

### 1. CloudFormation Operations
- Create, update, and delete stacks
- Describe stacks and stack events
- Manage changesets
- Validate templates

### 2. S3 Bucket Management
- Create and configure the static website bucket: `grupoparrajimenez-com-static-site-aws`
- Upload website files
- Configure bucket policies and public access settings
- Manage bucket tagging

### 3. DynamoDB Table Management
- Create and manage the `contact-form-submissions` table
- Put and retrieve items
- Tag resources (if needed)

### 4. Lambda Function Management
- Create and update the `contact-form-function`
- Deploy function code
- Add API Gateway invoke permissions
- Manage function configuration

### 5. IAM Role Management
- Create the `contact-form-lambda-role`
- Attach inline policies for Lambda execution
- Pass role to Lambda service

### 6. API Gateway Management
- Create REST API for contact form
- Configure resources and methods
- Create deployments and stages
- Tag API resources

### 7. CloudFront Distribution
- Create and manage CloudFront distribution
- Configure origins and cache behaviors
- Tag distribution

### 8. CloudWatch Logs
- Create log groups for Lambda function
- Write logs during function execution

## Security Notes

1. **Least Privilege**: This policy follows the principle of least privilege, granting only the permissions needed for this specific stack.

2. **Resource Restrictions**: Most permissions are scoped to specific resources (e.g., specific bucket names, function names) rather than using wildcards.

3. **CloudFront Exception**: CloudFront permissions require `Resource: "*"` due to AWS API limitations.

4. **Account ID**: The policy is configured for AWS account `593922335145` and IAM user `johnosorio`.

## Troubleshooting Common Permission Errors

### "User is not authorized to perform: dynamodb:TagResource"
- This is now optional - tags have been removed from the DynamoDB table in the CloudFormation template

### "Bucket cannot have ACLs set with ObjectOwnership's BucketOwnerEnforced setting"
- Fixed in the CloudFormation template by removing `AccessControl: PublicRead`

### "Requires capabilities: [CAPABILITY_NAMED_IAM]"
- Fixed in `deploy-aws.sh` by adding `--capabilities CAPABILITY_NAMED_IAM`

## Deployment Command

After applying the permissions, deploy using:

```bash
./deploy-aws.sh
```

## Cleanup

To remove the stack and all resources:

```bash
./undeploy-aws.sh
```
