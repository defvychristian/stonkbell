// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";

/// @title StonkBell — Base Stocks Maxxing (Meme track)
/// @notice Minimal ERC-721 collectible for minted memes, with one-vote-per-wallet-per-day
///         voting and a daily check-in streak. Testnet only. No fees, no owner privileges,
///         no pause, no upgradeability, no custody, no token launch, no US trading.
/// @dev Day numbers are `block.timestamp / 1 days` (UTC days). `lastCheckIn` returns a
///      day number, not a timestamp. Token IDs start at 0.
contract StonkBell is ERC721, ERC721URIStorage {
    /// @notice A single minted meme.
    struct Meme {
        address creator;
        string uri;
        uint256 votes;
        uint256 day; // Day number (block.timestamp / 1 days) on which the meme was minted.
    }

    /// @notice Meme data by token ID. The auto-generated getter returns
    ///         (address creator, string uri, uint256 votes, uint256 day).
    mapping(uint256 => Meme) public memes;

    /// @notice Next token ID to mint; also equals the total number of memes minted.
    uint256 private _nextTokenId;

    /// @notice Last day (day number) on which a wallet voted for a given meme.
    mapping(uint256 => mapping(address => uint256)) private _lastVoteDay;

    /// @notice True once a wallet has ever voted for a given meme. Day 0 is a valid
    ///         day number, so a bare mapping read cannot distinguish "never" from "day 0".
    mapping(uint256 => mapping(address => bool)) private _hasVoted;

    /// @notice Current check-in streak per wallet.
    mapping(address => uint256) private _streaks;

    /// @notice Last day (day number) on which a wallet checked in.
    mapping(address => uint256) private _lastCheckInDay;

    /// @notice True once a wallet has ever checked in (day 0 is a valid day number,
    ///         so a bare mapping read cannot distinguish "never" from "day 0").
    mapping(address => bool) private _hasCheckedIn;

    event MemeMinted(uint256 indexed tokenId, address indexed creator, string uri, uint256 day);
    event Voted(uint256 indexed memeId, address indexed voter, uint256 day);
    event CheckedIn(address indexed user, uint256 streak, uint256 day);

    constructor() ERC721("StonkBell", "BELL") {}

    /// @notice Mint a meme collectible to the caller.
    /// @param uri Metadata URI (e.g. an IPFS URI) for the meme.
    /// @return tokenId The newly minted token ID.
    function mintMeme(string calldata uri) external returns (uint256 tokenId) {
        tokenId = _nextTokenId;
        _nextTokenId += 1;
        _safeMint(msg.sender, tokenId);
        _setTokenURI(tokenId, uri);
        memes[tokenId] = Meme({creator: msg.sender, uri: uri, votes: 0, day: _today()});
        emit MemeMinted(tokenId, msg.sender, uri, _today());
    }

    /// @notice Vote for a meme. One vote per wallet per meme per day.
    /// @param memeId Token ID of the meme to vote for.
    function vote(uint256 memeId) external {
        require(memeId < _nextTokenId, "StonkBell: meme does not exist");
        uint256 today = _today();
        require(!_hasVoted[memeId][msg.sender] || _lastVoteDay[memeId][msg.sender] != today, "StonkBell: already voted today");
        _lastVoteDay[memeId][msg.sender] = today;
        _hasVoted[memeId][msg.sender] = true;
        memes[memeId].votes += 1;
        emit Voted(memeId, msg.sender, today);
    }

    /// @notice Daily check-in. Increments the streak on consecutive days, resets to 1
    ///         after a missed day. Reverts if already checked in today.
    function checkIn() external {
        uint256 today = _today();
        require(!_hasCheckedIn[msg.sender] || _lastCheckInDay[msg.sender] != today, "StonkBell: already checked in today");
        if (_hasCheckedIn[msg.sender] && _lastCheckInDay[msg.sender] == today - 1) {
            _streaks[msg.sender] += 1;
        } else {
            _streaks[msg.sender] = 1;
        }
        _lastCheckInDay[msg.sender] = today;
        _hasCheckedIn[msg.sender] = true;
        emit CheckedIn(msg.sender, _streaks[msg.sender], today);
    }

    /// @notice Total number of memes minted.
    function totalMemes() external view returns (uint256) {
        return _nextTokenId;
    }

    /// @notice Current check-in streak of a wallet.
    function getStreak(address user) external view returns (uint256) {
        return _streaks[user];
    }

    /// @notice Last check-in day number (block.timestamp / 1 days) of a wallet.
    /// @dev Returns 0 for a wallet that has never checked in.
    function lastCheckIn(address user) external view returns (uint256) {
        return _lastCheckInDay[user];
    }

    /// @notice True if a wallet has already voted for a meme today.
    function hasVotedToday(address user, uint256 memeId) external view returns (bool) {
        return _hasVoted[memeId][user] && _lastVoteDay[memeId][user] == _today();
    }

    /// @notice Current day number (block.timestamp / 1 days).
    function _today() internal view returns (uint256) {
        return block.timestamp / 1 days;
    }

    // ERC721URIStorage overrides (required by Solidity).
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
