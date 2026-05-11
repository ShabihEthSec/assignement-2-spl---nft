import "dotenv/config";

import {
  appendTransactionMessageInstructions,
  assertIsTransactionWithBlockhashLifetime,
  createKeyPairSignerFromBytes,
  createSolanaRpc,
  createSolanaRpcSubscriptions,
  createTransactionMessage,
  generateKeyPairSigner,
  getSignatureFromTransaction,
  sendAndConfirmTransactionFactory,
  setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash,
  signTransactionMessageWithSigners,
} from "@solana/kit";

import {
  getInitializeMintInstruction,
  getMintSize,
  TOKEN_PROGRAM_ADDRESS,
} from "@solana-program/token";

import { getCreateAccountInstruction } from "@solana-program/system";

import wallet from "../../devnet-wallet.json";

// Create RPC connection
const rpc = createSolanaRpc(
  process.env.SOLANA_RPC_URL ?? "https://api.devnet.solana.com",
);

// Create WebSocket subscriptions connection
const rpcSubscriptions = createSolanaRpcSubscriptions(
  process.env.SOLANA_WS_URL ?? "wss://api.devnet.solana.com",
);

(async () => {
  try {
    // Create signer from local wallet
    const signer = await createKeyPairSignerFromBytes(new Uint8Array(wallet));

    // Generate new mint account signer
    const mintSigner = await generateKeyPairSigner();

    // Get required mint account size
    const mintSpace = BigInt(getMintSize());

    // Fetch rent exempt amount
    const rentExemptionAmount = await rpc
      .getMinimumBalanceForRentExemption(mintSpace)
      .send();

    // Fetch latest blockhash
    const { value: latestBlockhash } = await rpc.getLatestBlockhash().send();

    // Transaction sender factory
    const sendAndConfirm = sendAndConfirmTransactionFactory({
      rpc,
      rpcSubscriptions,
    });

    // Create transaction message
    const transaction = createTransactionMessage({ version: 0 });

    // Set fee payer
    const transactionWithFeePayer = setTransactionMessageFeePayerSigner(
      signer,
      transaction,
    );

    // Set blockhash lifetime
    const transactionWithLifetime = setTransactionMessageLifetimeUsingBlockhash(
      latestBlockhash,
      transactionWithFeePayer,
    );

    // Append instructions
    const transactionWithInstructions = appendTransactionMessageInstructions(
      [
        // Create mint account
        getCreateAccountInstruction({
          payer: signer,
          newAccount: mintSigner,
          lamports: rentExemptionAmount,
          space: mintSpace,
          programAddress: TOKEN_PROGRAM_ADDRESS,
        }),

        // Initialize mint
        getInitializeMintInstruction({
          mint: mintSigner.address,
          decimals: 9,
          mintAuthority: signer.address,
        }),
      ],
      transactionWithLifetime,
    );

    // Sign transaction
    const signedTransaction = await signTransactionMessageWithSigners(
      transactionWithInstructions,
    );

    // Safety assertion
    assertIsTransactionWithBlockhashLifetime(signedTransaction);

    // Get signature
    const signature = getSignatureFromTransaction(signedTransaction);

    // Send and confirm transaction
    await sendAndConfirm(signedTransaction, {
      commitment: "confirmed",
    });

    console.log("\n====================================");
    console.log("SPL TOKEN MINT CREATED SUCCESSFULLY");
    console.log("====================================");
    console.log("Mint Address:", mintSigner.address);
    console.log("Decimals:", 9);
    console.log("Transaction Signature:", signature);
    console.log("Network: Devnet");
    console.log("====================================\n");
  } catch (error) {
    console.error("Error creating SPL mint:");
    console.error(error);
  }
})();
