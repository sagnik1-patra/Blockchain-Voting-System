import React, { createContext, useState, useContext, useEffect } from 'react';
import { ethers } from 'ethers';
import VotingArtifact from '../../../blockchain/artifacts/contracts/Voting.sol/Voting.json';

const Web3Context = createContext();

const CONTRACT_ADDRESS = '0x5FbDB2315678afecb367f032d93F642f64180aa3';

export const Web3Provider = ({ children }) => {
    const [account, setAccount] = useState(null);
    const [contract, setContract] = useState(null);
    const [provider, setProvider] = useState(null);

    const connectWallet = async () => {
        if (window.ethereum) {
            try {
                const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
                setAccount(accounts[0]);
                
                const tempProvider = new ethers.BrowserProvider(window.ethereum);
                const signer = await tempProvider.getSigner();
                const tempContract = new ethers.Contract(CONTRACT_ADDRESS, VotingArtifact.abi, signer);
                
                setProvider(tempProvider);
                setContract(tempContract);
                return accounts[0];
            } catch (error) {
                console.error("User denied account access");
            }
        } else {
            alert('MetaMask not detected! Please install it.');
        }
    };

    useEffect(() => {
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', (accounts) => {
                setAccount(accounts[0] || null);
            });
        }
    }, []);

    return (
        <Web3Context.Provider value={{ account, contract, provider, connectWallet }}>
            {children}
        </Web3Context.Provider>
    );
};

export const useWeb3 = () => useContext(Web3Context);
