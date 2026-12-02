#!/bin/bash

set -euxo pipefail

# docker compose needs this variable while it parses the compose file, including
# for `docker compose down`. The submodule's initializer writes it later, which
# is too late for Codespaces where it is not already present in the environment.
readonly workspace_folder="$(pwd)"
readonly wanted_line_key="LOCAL_WORKSPACE_FOLDER"
readonly wanted_line="${wanted_line_key}='${workspace_folder}'"
readonly env_file=".env"
if [[ -f "${env_file}" ]] && grep -q "^${wanted_line_key}=" "${env_file}"; then
  sed -i "s,^${wanted_line_key}=.*,${wanted_line}," "${env_file}"
else
  echo "${wanted_line}" >>"${env_file}"
fi

git submodule update --init

.devcontainer/frigate-hass-integration/.devcontainer/scripts/devcontainer_initialize.sh

echo "$0 finished." >&2
