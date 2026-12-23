FROM mcr.microsoft.com/devcontainers/javascript-node:22-bookworm

# Install additional utility packages and Google Chrome for /browser support
RUN apt-get update && export DEBIAN_FRONTEND=noninteractive \
    && apt-get -y install --no-install-recommends git curl unzip ca-certificates gnupg \
    && install -m 0755 -d /usr/share/keyrings \
    && curl -fsSL https://dl.google.com/linux/linux_signing_key.pub | gpg --dearmor -o /usr/share/keyrings/google-chrome.gpg \
    && chmod a+r /usr/share/keyrings/google-chrome.gpg \
    && echo "deb [arch=amd64 signed-by=/usr/share/keyrings/google-chrome.gpg] https://dl.google.com/linux/chrome/deb/ stable main" > /etc/apt/sources.list.d/google-chrome.list \
    && apt-get update \
    && apt-get -y install --no-install-recommends google-chrome-stable \
    && apt-get clean -y && rm -rf /var/lib/apt/lists/* \
    && mkdir -p /home/node/.gemini/config/plugins /home/node/.config/google-chrome \
    && chown -R node:node /home/node/.gemini /home/node/.config

WORKDIR /workspaces/augustohassel.github.io

