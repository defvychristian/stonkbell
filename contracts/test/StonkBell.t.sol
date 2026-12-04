// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Test} from "forge-std/Test.sol";
import {StonkBell} from "../src/StonkBell.sol";

contract StonkBellTest is Test {
    StonkBell public bell;
    address public alice = address(0xA11CE);
    address public bob = address(0xB0B);

    string constant URI = "ipfs://bafytest/stonkbell-meme-1.json";

    function setUp() public {
        bell = new StonkBell();
    }

    function testMintCreatesTokenWithCorrectUriAndCreator() public {
        vm.prank(alice);
        uint256 tokenId = bell.mintMeme(URI);

        assertEq(tokenId, 0);
        assertEq(bell.totalMemes(), 1);
        assertEq(bell.ownerOf(0), alice);
        assertEq(bell.tokenURI(0), URI);

        (address creator, string memory uri, uint256 votes, uint256 day) = bell.memes(0);
        assertEq(creator, alice);
        assertEq(uri, URI);
        assertEq(votes, 0);
        assertEq(day, block.timestamp / 1 days);
    }

    function testMintSecondMemeIncrementsTokenId() public {
        vm.prank(alice);
        assertEq(bell.mintMeme(URI), 0);
        vm.prank(bob);
        assertEq(bell.mintMeme("ipfs://other"), 1);
        assertEq(bell.totalMemes(), 2);
    }

    function testVoteIncrementsOnce() public {
        vm.prank(alice);
        bell.mintMeme(URI);
        vm.prank(bob);
        bell.vote(0);

        (, , uint256 votes, ) = bell.memes(0);
        assertEq(votes, 1);
        assertTrue(bell.hasVotedToday(bob, 0));
        assertFalse(bell.hasVotedToday(alice, 0));
    }

    function testVoteRevertsOnSecondVoteSameDay() public {
        vm.prank(alice);
        bell.mintMeme(URI);
        vm.prank(bob);
        bell.vote(0);
        vm.prank(bob);
        vm.expectRevert("StonkBell: already voted today");
        bell.vote(0);
    }

    function testVoteWorksAgainNextDay() public {
        vm.prank(alice);
        bell.mintMeme(URI);
        vm.prank(bob);
        bell.vote(0);
        vm.warp(block.timestamp + 1 days);
        assertFalse(bell.hasVotedToday(bob, 0));
        vm.prank(bob);
        bell.vote(0);
        (, , uint256 votes, ) = bell.memes(0);
        assertEq(votes, 2);
    }

    function testVoteRevertsOnNonexistentMeme() public {
        vm.prank(bob);
        vm.expectRevert("StonkBell: meme does not exist");
        bell.vote(0);
        vm.prank(bob);
        vm.expectRevert("StonkBell: meme does not exist");
        bell.vote(99);
    }

    function testCheckInStreakIncrementsOnConsecutiveDays() public {
        vm.prank(alice);
        bell.checkIn();
        assertEq(bell.getStreak(alice), 1);
        assertEq(bell.lastCheckIn(alice), block.timestamp / 1 days);

        vm.warp(block.timestamp + 1 days);
        vm.prank(alice);
        bell.checkIn();
        assertEq(bell.getStreak(alice), 2);

        vm.warp(block.timestamp + 1 days);
        vm.prank(alice);
        bell.checkIn();
        assertEq(bell.getStreak(alice), 3);
    }

    function testCheckInResetsAfterMissedDay() public {
        vm.prank(alice);
        bell.checkIn();
        vm.warp(block.timestamp + 1 days);
        vm.prank(alice);
        bell.checkIn();
        assertEq(bell.getStreak(alice), 2);

        // Miss one full day, then check in again: streak resets to 1.
        vm.warp(block.timestamp + 2 days);
        vm.prank(alice);
        bell.checkIn();
        assertEq(bell.getStreak(alice), 1);
    }

    function testCheckInRevertsOnDoubleCheckInSameDay() public {
        vm.prank(alice);
        bell.checkIn();
        vm.prank(alice);
        vm.expectRevert("StonkBell: already checked in today");
        bell.checkIn();
        assertEq(bell.getStreak(alice), 1);
    }

    function testCheckInWorksAgainNextDayAfterRevert() public {
        vm.prank(alice);
        bell.checkIn();
        vm.warp(block.timestamp + 1 days);
        vm.prank(alice);
        bell.checkIn();
        assertEq(bell.getStreak(alice), 2);
    }

    function testFreshWalletHasZeroStreak() public view {
        assertEq(bell.getStreak(alice), 0);
        assertEq(bell.lastCheckIn(alice), 0);
    }
}
