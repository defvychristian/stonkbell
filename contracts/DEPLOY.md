# StonkBell — Base Sepolia Deployment

## Status: NOT YET DEPLOYED (blocked — see below)

- **Network:** Base Sepolia, chain ID 84532
- **Contract:** `StonkBell` (`src/StonkBell.sol`, Solidity 0.8.24, OpenZeppelin v5.4.0)
- **Deployer (fresh testnet-only wallet):** `0x37b1c1047894C9360504C755223db53EB75b3BCc`
- **Contract address:** _not deployed yet_
- **Deploy transaction:** _none yet_
- **Basescan link:** _none yet_
- **Deploy gas used:** _not measured — the deploy dry-run could not reach the RPC (see blocker)_
- **Build:** `forge build` succeeds; bytecode 7,036 bytes, deployed bytecode 6,540 bytes
- **Tests:** `forge test` — 11 passed, 0 failed, 0 skipped

The deployer private key is stored only in the local gitignored `.env` in this
folder. It is never committed and must not be shared. The deployer wallet
currently holds **0 Sepolia ETH**.

## Blocker (exact)

1. **The Base Sepolia RPC is unreachable from this VM.** `cast chain-id` /
   `cast block-number` against `https://sepolia.base.org` timed out, and direct
   `curl` JSON-RPC POSTs to `https://sepolia.base.org` and to the public
   fallback `https://base-sepolia-rpc.publicnode.com` also returned empty /
   timed out. (An earlier `curl -I` to `https://sepolia.base.org` returned
   `403 Forbidden` from Cloudflare, so the host resolves but JSON-RPC calls do
   not complete from here.) Without a working RPC, Foundry cannot broadcast
   the deployment.
2. **The deployer wallet is unfunded (0 Sepolia ETH).** All free Base Sepolia
   faucets require a human login / captcha in a browser, which this agent
   cannot complete:
   - Coinbase Developer Platform faucet — https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet (requires Coinbase login)
   - QuickNode faucet — https://faucet.quicknode.com/base/sepolia (requires account login)
   - Alchemy faucet — https://www.alchemy.com/faucets/base-sepolia (requires account login)
   - Google Cloud Web3 faucet — requires Google sign-in
   No money was spent, and no faucet form was submitted.

## Manual deploy steps (under 10 minutes, human)

Prerequisites: the deployer address above, a browser, and Foundry
(`forge`, `cast`) or any wallet that can send a contract deployment.

1. **Fund the deployer (2 min).** Open
   https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet in a browser,
   sign in, paste deployer address `0x37b1c1047894C9360504C755223db53EB75b3BCc`,
   and request testnet ETH (about 0.01 ETH is far more than enough; the
   contract is ~7 KB of bytecode). Any of the faucets listed above works.
   Verify funding:
   `cast balance 0x37b1c1047894C9360504C755223db53EB75b3BCc --rpc-url https://sepolia.base.org`
2. **Deploy (2 min).** From this folder, with the `.env` already containing
   the deployer `PRIVATE_KEY`:
   ```bash
   cd ~/workspace/base-stocks-maxxing/stonkbell/contracts
   export $(grep -v '^#' .env | xargs)
   forge script script/Deploy.s.sol --rpc-url https://sepolia.base.org \
     --private-key $PRIVATE_KEY --broadcast
   ```
   Note the printed contract address and transaction hash.
3. **Verify on Basescan (3 min).**
   ```bash
   forge verify-contract <CONTRACT_ADDRESS> src/StonkBell.sol:StonkBell \
     --chain-id 84532 --etherscan-api-key <BASESCAN_API_KEY>
   ```
   (A free Basescan API key from https://sepolia.basescan.org/myapikey is
   enough.) Then open https://sepolia.basescan.org/address/<CONTRACT_ADDRESS>
   and confirm the contract code and a successful deploy transaction.
4. **Record the deployment (1 min).** Fill in `deploy-sepolia.json` in this
   folder with the contract address, transaction hash, Basescan URL, deployer
   address, and gas used, and update the Status section at the top of this
   file. The full ABI is already saved at `abi.json`.

## Alternative if the RPC stays blocked on this VM

Deploy from any machine with normal internet access (e.g. Defvy's laptop)
using the same steps above — the contract source, deploy script, `.env`
deployer key, and ABI in this folder are all that is needed. Never use a
different deployer key unless the `.env` is updated and the new address is
recorded here.
