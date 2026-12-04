// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {StonkBell} from "../src/StonkBell.sol";

/// @notice Deploys StonkBell to the configured network (Base Sepolia by default).
/// @dev Run with: forge script script/Deploy.s.sol --rpc-url https://sepolia.base.org
///      --private-key $PRIVATE_KEY --broadcast
///      The deployer key must be a fresh testnet-only wallet. Never use a mainnet key.
contract Deploy is Script {
    function run() external returns (StonkBell bell) {
        vm.startBroadcast();
        bell = new StonkBell();
        vm.stopBroadcast();
        console.log("StonkBell deployed at:", address(bell));
        console.log("Deployer:", msg.sender);
    }
}
