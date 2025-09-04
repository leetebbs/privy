"use client";
import Image from "next/image";
import { usePrivy , useSendTransaction} from "@privy-io/react-auth";
import { sendTransaction } from "viem/actions";
import { baseSepolia, sepolia } from "viem/chains";
import {useSmartWallets} from '@privy-io/react-auth/smart-wallets';
import {encodeFunctionData, erc20Abi} from "viem";
export default function Home() {
  const {ready, authenticated, user, login, logout} = usePrivy();

  const {sendTransaction} = useSendTransaction();
  const {client} = useSmartWallets();

  // const handleSendTransaction = async () => {

  //   const txHash = await sendTransaction({
  //     to: "0x473fa0F100981fffFf40dB48B29B97AF9A44Dbbc", // recipient address
  //     value: "0.1",
  //   });

  //   console.log("Transaction sent:", txHash);
  // };

  // const sendTxSepolia = async () => {
  //   const txHash = await sendTransaction({
  //     to: "0x473fa0F100981fffFf40dB48B29B97AF9A44Dbbc", // recipient address
  //     value: "0.1",
  //     chainId: sepolia.id,
  //   });

  //   console.log("Transaction sent:", txHash);
  // };

  const data = encodeFunctionData({
    abi: erc20Abi,
    functionName: 'transfer',
    args: ['0x473fa0F100981fffFf40dB48B29B97AF9A44Dbbc', BigInt("1000000")] //Address: the recipient,  1 usdc  
  })

  const sendSmartTx = async () => {
    if(!client) return;
const txHash = await client.sendTransaction({
    chain: baseSepolia,
    to: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',// base usdc token address (the token address to be sent)
    data
});

    console.log("Transaction sent:", txHash);
  };

  if(!ready) return <div>Loading...</div>;

  return (
    <div>

      {!authenticated ? (
        <button onClick={login}>Login</button>
      ) : (
        <div>
          <button onClick={logout}>Logout</button>
          {/* <button onClick={handleSendTransaction}>Send Base Sepolia Transaction</button>
          <button onClick={sendTxSepolia}>Send ETH Sepolia Transaction</button> */}
          <button onClick={sendSmartTx}>Send Smart Wallet Transaction</button>
        </div>

      )}

    <h1>User Information</h1>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}
