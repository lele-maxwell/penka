//! Settings, read from environment variables only (see `.env.example`).

use std::net::{IpAddr, Ipv4Addr, SocketAddr};

/// Version baked in at build time (`PENKA_VERSION`), "dev" on your computer.
pub const VERSION: &str = match option_env!("PENKA_VERSION") {
    Some(v) => v,
    None => "dev",
};

pub struct Config {
    pub addr: SocketAddr,
}

impl Config {
    pub fn from_env() -> Result<Self, String> {
        let port = match std::env::var("PORT") {
            Ok(p) => p
                .parse::<u16>()
                .map_err(|_| format!("PORT must be a number, got {p:?}"))?,
            Err(_) => 3000,
        };
        Ok(Self {
            addr: SocketAddr::new(IpAddr::V4(Ipv4Addr::UNSPECIFIED), port),
        })
    }
}
