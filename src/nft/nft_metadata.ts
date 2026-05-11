import "dotenv/config";

import {
  createSignerFromKeypair,
  signerIdentity,
} from "@metaplex-foundation/umi";

import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";

import { irysUploader } from "@metaplex-foundation/umi-uploader-irys";

import wallet from "../../devnet-wallet.json";

// Create UMI instance
const umi = createUmi(
  process.env.SOLANA_RPC_URL ?? "https://api.devnet.solana.com",
);

// Load local wallet
const keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet));

// Create signer
const signer = createSignerFromKeypair(umi, keypair);

// Configure Irys uploader
umi.use(
  irysUploader({
    address: "https://devnet.irys.xyz/",
  }),
);

// Set signer identity
umi.use(signerIdentity(signer));

(async () => {
  try {
    console.log("\n====================================");
    console.log("UPLOADING NFT METADATA");
    console.log("====================================");

    // Paste image URI from nft_image.ts
    const imageUri =
      "https://gateway.irys.xyz/HDm4yuTkRPpf1HQBogMDkr9521sh4s37pnMkz2qiqpwH";

    // NFT metadata
    const metadata = {
      name: "Shabih NFT",
      symbol: "SHB",
      description: "Custom MPL Core NFT created for Assignment 2",

      image: imageUri,

      attributes: [
        {
          trait_type: "Rarity",
          value: "Legendary",
        },
        {
          trait_type: "Creator",
          value: "Shabih",
        },
        {
          trait_type: "Batch",
          value: "Q2",
        },
      ],

      properties: {
        files: [
          {
            type: "image/png",
            uri: imageUri,
          },
        ],

        category: "image",
      },
    };

    // Upload metadata JSON
    const metadataUri = await umi.uploader.uploadJson(metadata);

    console.log("Metadata uploaded successfully");
    console.log("Metadata URI:", metadataUri);
    console.log("====================================\n");
  } catch (error) {
    console.error("Failed to upload metadata");
    console.error(error);
  }
})();
