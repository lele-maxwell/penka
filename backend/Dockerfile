# penka-api: the Rust server, built as one static binary (musl), run in the
# smallest distroless image: no shell, no package manager, no OpenSSL or libc,
# non-root user. Fewer libraries inside = fewer vulnerabilities to patch.

# 1. Build.
FROM rust:1.100.1-alpine3.23 AS build
RUN apk add --no-cache musl-dev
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
FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /src/target/release/penka-api /usr/local/bin/penka-api
ENV PORT=3000
EXPOSE 3000
USER nonroot
ENTRYPOINT ["/usr/local/bin/penka-api"]
