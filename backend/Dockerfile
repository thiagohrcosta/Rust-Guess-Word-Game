# Development image for the Rust backend.
# Source code is bind-mounted at /app by docker-compose.yml, so this image only
# holds the toolchain and the file watcher.
FROM rust:1-slim-bookworm

# watchexec rebuilds and restarts the program when a .rs or Cargo.toml changes.
RUN cargo install --locked watchexec-cli

WORKDIR /app

# Port the HTTP API will listen on (bind to 0.0.0.0, not 127.0.0.1, inside the container).
EXPOSE 8080

CMD ["watchexec", "--restart", "--exts", "rs,toml", "--ignore", "target/**", "--", "cargo", "run"]
