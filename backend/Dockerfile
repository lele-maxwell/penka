# penka-api: the Rust server, built with Rust, run in a tiny distroless image
# (no shell, no package manager, runs as a non-root user).

# 1. Build.
FROM rust:1.91.1-slim-bookworm AS build
WORKDIR /src
# Build the dependencies first, so they are cached when only our code changes.
COPY rust-toolchain.toml Cargo.toml Cargo.lock ./
RUN mkdir src && echo 'fn main() {}' > src/main.rs \
 && cargo build --release --locked \
 && rm -rf src
COPY src ./src
ARG VERSION=dev
ENV PENKA_VERSION=$VERSION
RUN touch src/main.rs && cargo build --release --locked

# 2. Run.
FROM gcr.io/distroless/cc-debian12:nonroot
COPY --from=build /src/target/release/penka-api /usr/local/bin/penka-api
ENV PORT=3000
EXPOSE 3000
USER nonroot
ENTRYPOINT ["/usr/local/bin/penka-api"]
