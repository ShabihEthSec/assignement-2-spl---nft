import "dotenv/config";

import {
  createSignerFromKeypair,
  generateSigner,
  signerIdentity,
} from "@metaplex-foundation/umi";

import { base58 } from "@metaplex-foundation/umi/serializers";

import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";

import { create, mplCore } from "@metaplex-foundation/mpl-core";

import wallet from "../../devnet-wallet.json";

// Create UMI instance
const umi = createUmi(
  process.env.SOLANA_RPC_URL ?? "https://api.devnet.solana.com",
);

// Load local wallet
const keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet));

// Create signer
const signer = createSignerFromKeypair(umi, keypair);

// Set signer identity
umi.use(signerIdentity(signer));

// Load MPL Core plugin
umi.use(mplCore());

(async () => {
  try {
    console.log("\n====================================");
    console.log("MINTING MPL CORE NFT");
    console.log("====================================");

    // Paste metadata URI from nft_metadata.ts
    const metadataUri =
      "https://gateway.irys.xyz/CPsWGxxGqsLhkxn13CyHstygGT2gEDEnrNvpAekZfueJ";

    // Generate NFT asset signer
    const asset = generateSigner(umi);

    // Create MPL Core NFT
    const transaction = await create(umi, {
      asset,
      name: "Shabih NFT",
      uri: metadataUri,
    }).sendAndConfirm(umi);

    // Deserialize signature
    const signature = base58.deserialize(transaction.signature)[0];

    console.log("NFT minted successfully");
    console.log("NFT Asset Address:", asset.publicKey);
    console.log("Metadata URI:", metadataUri);
    console.log("Transaction Signature:", signature);
    console.log("====================================\n");
  } catch (error) {
    console.error("Failed to mint MPL Core NFT");
    console.error(error);
  }
})();
