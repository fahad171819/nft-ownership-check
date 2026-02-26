# nft-ownership-check
import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");

// Replace with NFT contract and wallet
const nftAddress = "NFT_CONTRACT_ADDRESS";
const walletAddress = "YOUR_WALLET_ADDRESS";

const abi = [
  "function balanceOf(address owner) view returns (uint256)"
];

async function checkOwnership() {
  const nft = new ethers.Contract(nftAddress, abi, provider);
  const balance = await nft.balanceOf(walletAddress);
  console.log(`NFTs owned by ${walletAddress}:`, balance.toString());
}

checkOwnership();
