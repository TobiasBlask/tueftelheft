#!/bin/sh
# Baut die Mac-App neu und legt sie in den Projektordner: ./app/bauen.sh
set -e
cd "$(dirname "$0")"
Z=$(mktemp -d)
xcodebuild -quiet -project Tueftelheft.xcodeproj -target Tueftelheft -configuration Release -sdk macosx SYMROOT="$Z" OBJROOT="$Z/obj" CODE_SIGN_IDENTITY=- CODE_SIGN_STYLE=Manual build
# Erst daneben ablegen und dann tauschen: So bleibt keine Datei stehen, die es im Projekt nicht mehr gibt.
rm -rf ../Tüftelheft.app.neu
ditto "$Z/Release/Tueftelheft.app" ../Tüftelheft.app.neu
rm -rf ../Tüftelheft.app
mv ../Tüftelheft.app.neu ../Tüftelheft.app
rm -rf "$Z"
echo "Fertig: Tüftelheft.app"
