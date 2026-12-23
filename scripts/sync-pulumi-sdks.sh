#!/usr/bin/env bash
# Pins each Pulumi SDK to its PATH plugin's version, the pair check-pulumi-plugins
# compares, so the Renovate fixup moves an SDK with the flake.lock update.
set -euo pipefail

bun add --exact \
  "@pulumi/command@$COMMAND_PLUGIN_VERSION" \
  "@pulumi/github@$GITHUB_PLUGIN_VERSION" \
  "@pulumi/gitlab@$GITLAB_PLUGIN_VERSION" \
  "@unmango/pulumi-git@https://github.com/UnstoppableMango/pulumi-provider-git/releases/download/v$GIT_PLUGIN_VERSION/unmango-pulumi-git-$GIT_PLUGIN_VERSION.tgz"
