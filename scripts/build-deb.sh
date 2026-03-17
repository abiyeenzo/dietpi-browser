#!/bin/bash

# Build script for DietPi Browser .deb package
# Author: Abiye Gebresilassie Enzo Emmanuel

set -e

PACKAGE_NAME="dietpi-browser"
VERSION="1.0.0"
ARCH="all"
DEB_FILE="${PACKAGE_NAME}_${VERSION}_${ARCH}.deb"
BUILD_DIR="/tmp/dietpi-browser-build"

echo "🌐 Building ${PACKAGE_NAME} v${VERSION}..."
echo "══════════════════════════════════════════════"

# Clean previous build
rm -rf "${BUILD_DIR}"
rm -f "${DEB_FILE}"

# Create build directory structure
mkdir -p "${BUILD_DIR}/usr/share/${PACKAGE_NAME}"
mkdir -p "${BUILD_DIR}/usr/bin"
mkdir -p "${BUILD_DIR}/DEBIAN"

# Copy project files
cp -r /root/dietpi-browser/src "${BUILD_DIR}/usr/share/${PACKAGE_NAME}/"
cp /root/dietpi-browser/package.json "${BUILD_DIR}/usr/share/${PACKAGE_NAME}/"
cp /root/dietpi-browser/README.md "${BUILD_DIR}/usr/share/${PACKAGE_NAME}/"
cp /root/dietpi-browser/LICENSE "${BUILD_DIR}/usr/share/${PACKAGE_NAME}/"

# Create wrapper script
cat > "${BUILD_DIR}/usr/bin/${PACKAGE_NAME}" << 'EOF'
#!/bin/bash
NODE_PATH=/usr/share/dietpi-browser node /usr/share/dietpi-browser/src/browser.js "$@"
EOF

chmod +x "${BUILD_DIR}/usr/bin/${PACKAGE_NAME}"

# Create control file
cat > "${BUILD_DIR}/DEBIAN/control" << EOF
Package: ${PACKAGE_NAME}
Version: ${VERSION}
Section: utils
Priority: optional
Architecture: ${ARCH}
Depends: nodejs (>=16.0.0), chromium
Maintainer: Abiye Gebresilassie Enzo Emmanuel <abiye.enzo@example.com>
Description: CLI browser for DietPi with JavaScript support
 A full-featured command-line web browser that supports JavaScript,
 modern web rendering, and interactive navigation.
EOF

# Create copyright file
cat > "${BUILD_DIR}/DEBIAN/copyright" << EOF
Format: https://www.debian.org/doc/packaging-manuals/copyright-format/1.0/
Upstream-Name: dietpi-browser
Upstream-Contact: Abiye Gebresilassie Enzo Emmanuel
Source: https://github.com/abiyeenzo/dietpi-browser

Files: *
Copyright: 2026 Abiye Gebresilassie Enzo Emmanuel
License: MIT

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
EOF

# Create changelog
cat > "${BUILD_DIR}/DEBIAN/changelog" << EOF
${PACKAGE_NAME} (${VERSION}) unstable; urgency=medium

  * Initial release
  * JavaScript support via Playwright/Chromium
  * Interactive CLI navigation
  * Screenshot capability
  * Markdown rendering

 -- Abiye Gebresilassie Enzo Emmanuel <abiye.enzo@example.com>  $(date -R)
EOF

# Set proper permissions
chmod -R 755 "${BUILD_DIR}/usr"
chmod 644 "${BUILD_DIR}/usr/share/${PACKAGE_NAME}/package.json"
chmod 644 "${BUILD_DIR}/usr/share/${PACKAGE_NAME}/README.md"
chmod 644 "${BUILD_DIR}/usr/share/${PACKAGE_NAME}/LICENSE"

# Build the package
cd "${BUILD_DIR}"
dpkg-deb --build . "${DEB_FILE}" 2>/dev/null

# Copy to project directory
cp "${DEB_FILE}" /root/dietpi-browser/

# Cleanup
cd /root/dietpi-browser
rm -rf "${BUILD_DIR}"

echo ""
echo "✅ Build completed successfully!"
echo "📦 Package: /root/dietpi-browser/${DEB_FILE}"
echo ""
echo "To install:"
echo "  sudo dpkg -i ${DEB_FILE}"
echo "  sudo apt-get install -f  # If dependencies missing"
echo ""
