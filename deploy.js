const HDWalletProvider = require('truffle-hdwallet-provider');
const Web3 = require('web3');
const compiledFactory = require('./build/ElectionFact.json');

const provider = new HDWalletProvider(
  'YOUR_MNEMONIC_PHRASE',
  'https://rinkeby.infura.io/YOUR_PROJECT_KEY'
);

const web3 = new Web3(provider);

const deploy = async () => {
  const accounts = await web3.eth.getAccounts();

  const result = await new web3.eth.Contract(
      JSON.parse(compiledFactory.interface)
    )
    .deploy({ data: compiledFactory.bytecode })
    .send({ from: accounts[0], gas: '5000000' });

  console.log('Contract deployed to', result.options.address);
};

deploy();