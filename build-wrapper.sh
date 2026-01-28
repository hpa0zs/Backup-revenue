#!/bin/bash

# BUILD WRAPPER - Show real errors, fail properly with memory optimization
# This script tries multiple build strategies but FAILS if none work

set -e  # Exit on any error

echo "🚀 Starting build..."

# Set Node.js memory options to prevent OOM
export NODE_OPTIONS="--max-old-space-size=4096"

# Limit CPU cores to prevent spawning too many workers
export UV_THREADPOOL_SIZE=4

echo "Attempting build with all checks..."
echo "Memory limit: 4096MB"
echo "Thread pool size: 4"

npm run build:normal

echo "✅ Build succeeded!"
exit 0
