# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep `main`'s `.const()` reads as they are.** The `.cookie` watch is what restarts the pool on a cookie rotation, and RPC and ZMQ need one bridge subscription each so a bitcoind restart does not restart the pool.
