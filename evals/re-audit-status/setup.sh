#!/usr/bin/env bash
# Copies the test website into the empty workspace of the run.
set -eu
case_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cp -R "$case_dir/site" .
cp -R "$case_dir/earlier" .
