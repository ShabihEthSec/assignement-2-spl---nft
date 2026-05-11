import "dotenv/config";

import { readFile } from "fs/promises";

import {
  createGenericFile,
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
    console.log("UPLOADING NFT IMAGE");
    console.log("====================================");

    // Read local image file
    const imageFile = await readFile("./assets/shabih-nft.png");

    // Create generic file object
    const umiFile = createGenericFile(imageFile, "shabih-nft.png", {
      contentType: "image/png",
    });

    // Upload image
    const [imageUri] = await umi.uploader.upload([umiFile]);

    console.log("Image uploaded successfully");
    console.log("Image URI:", imageUri);
    console.log("====================================\n");
  } catch (error) {
    console.error("Failed to upload NFT image");
    console.error(error);
  }
})();
