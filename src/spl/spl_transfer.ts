import "dotenv/config";

import {
  address,
  appendTransactionMessageInstructions,
  assertIsTransactionWithBlockhashLifetime,
  createKeyPairSignerFromBytes,
  createSolanaRpc,
  createSolanaRpcSubscriptions,
  createTransactionMessage,
  getSignatureFromTransaction,
  sendAndConfirmTransactionFactory,
  setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash,
  signTransactionMessageWithSigners,
} from "@solana/kit";

import {
  findAssociatedTokenPda,
  getCreateAssociatedTokenInstructionAsync,
  getTransferCheckedInstruction,
  TOKEN_PROGRAM_ADDRESS,
} from "@solana-program/token";

import wallet from "../../devnet-wallet.json";

// Create RPC connection
const rpc = createSolanaRpc(
  process.env.SOLANA_RPC_URL ?? "https://api.devnet.solana.com",
);

// Create WebSocket subscriptions
const rpcSubscriptions = createSolanaRpcSubscriptions(
  process.env.SOLANA_WS_URL ?? "wss://api.devnet.solana.com",
);

// SPL token mint address
const mintAddress = address("3hffnU92w9tSKnkpEpcq1uYSwCZkansZcYcirCmDx1Fk");

// Recipient wallet address
const recipientAddress = address(
  "5WriGy5vezTL3JZ5uDixMX1iXQtXwy1xddEPz2ExMTnJ",
);

// Token decimals used during mint initialization
const TOKEN_DECIMALS = 9;

// Transfer amount (1 token)
const TRANSFER_AMOUNT = 1_000_000_000n;

(async () => {
  try {
    console.log("\n====================================");
    console.log("TRANSFERRING SPL TOKENS");
    console.log("====================================");

    // Load wallet signer
    const signer = await createKeyPairSignerFromBytes(new Uint8Array(wallet));

    // Create transaction sender
    const sendAndConfirm = sendAndConfirmTransactionFactory({
      rpc,
      rpcSubscriptions,
    });

    // Find sender ATA
    const [senderAta] = await findAssociatedTokenPda({
      mint: mintAddress,
      owner: signer.address,
      tokenProgram: TOKEN_PROGRAM_ADDRESS,
    });

    console.log("Sender ATA:", senderAta);

    // Find recipient ATA
    const [recipientAta] = await findAssociatedTokenPda({
      mint: mintAddress,
      owner: recipientAddress,
      tokenProgram: TOKEN_PROGRAM_ADDRESS,
    });

    console.log("Recipient ATA:", recipientAta);

    // Create recipient ATA if missing
    const createRecipientAtaInstruction =
      await getCreateAssociatedTokenInstructionAsync({
        payer: signer,
        mint: mintAddress,
        owner: recipientAddress,
      });

    // Transfer instruction
    const transferInstruction = getTransferCheckedInstruction({
      source: senderAta,
      mint: mintAddress,
      destination: recipientAta,
      authority: signer,
      amount: TRANSFER_AMOUNT,
      decimals: TOKEN_DECIMALS,
    });

    // Fetch latest blockhash
    const { value: latestBlockhash } = await rpc.getLatestBlockhash().send();

    // Create transaction
    const transaction = createTransactionMessage({ version: 0 });

    // Set fee payer
    const transactionWithFeePayer = setTransactionMessageFeePayerSigner(
      signer,
      transaction,
    );

    // Set transaction lifetime
    const transactionWithLifetime = setTransactionMessageLifetimeUsingBlockhash(
      latestBlockhash,
      transactionWithFeePayer,
    );

    // Add instructions
    const transactionWithInstructions = appendTransactionMessageInstructions(
      [createRecipientAtaInstruction, transferInstruction],
      transactionWithLifetime,
    );

    // Sign transaction
    const signedTransaction = await signTransactionMessageWithSigners(
      transactionWithInstructions,
    );

    // Safety assertion
    assertIsTransactionWithBlockhashLifetime(signedTransaction);

    // Extract signature
    const signature = getSignatureFromTransaction(signedTransaction);

    // Send transaction
    await sendAndConfirm(signedTransaction, {
      commitment: "confirmed",
    });

    console.log("Transfer completed successfully");
    console.log("Mint Address:", mintAddress);
    console.log("Transferred Amount: 1 SHB");
    console.log("Recipient:", recipientAddress);
    console.log("Transaction Signature:", signature);
    console.log("====================================\n");
  } catch (error) {
    console.error("Failed to transfer SPL tokens");
    console.error(error);
  }
})();
