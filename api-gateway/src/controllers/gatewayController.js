const axios = require("axios");

exports.login = async (req, res) => {
  try {
    const response = await axios.post(
      `${process.env.AUTH_SERVICE_URL}/api/auth/login`,
      req.body
    );

    return res.json(response.data);
  } catch (error) {
    return res.status(error.response?.status || 500).json({
      success: false,
      message: "Gateway login failed",
      error: error.response?.data || error.message
    });
  }
};

exports.getBalance = async (req, res) => {
  try {
    const response = await axios.get(
      `${process.env.ACCOUNT_SERVICE_URL}/api/account/balance/${req.params.accountNumber}`
    );

    return res.json(response.data);
  } catch (error) {
    return res.status(error.response?.status || 500).json({
      success: false,
      message: "Gateway balance failed",
      error: error.response?.data || error.message
    });
  }
};

exports.deposit = async (req, res) => {
  try {
    const balanceResponse = await axios.post(
      `${process.env.ACCOUNT_SERVICE_URL}/api/account/deposit`,
      req.body
    );

    await axios.post(
      `${process.env.TRANSACTION_SERVICE_URL}/api/transactions`,
      {
        accountNumber: req.body.accountNumber,
        type: "deposit",
        amount: req.body.amount
      }
    );

    return res.json(balanceResponse.data);
  } catch (error) {
    return res.status(error.response?.status || 500).json({
      success: false,
      message: "Gateway deposit failed",
      error: error.response?.data || error.message
    });
  }
};

exports.withdraw = async (req, res) => {
  try {
    const balanceResponse = await axios.post(
      `${process.env.ACCOUNT_SERVICE_URL}/api/account/withdraw`,
      req.body
    );

    await axios.post(
      `${process.env.TRANSACTION_SERVICE_URL}/api/transactions`,
      {
        accountNumber: req.body.accountNumber,
        type: "withdraw",
        amount: req.body.amount
      }
    );

    return res.json(balanceResponse.data);
  } catch (error) {
    return res.status(error.response?.status || 500).json({
      success: false,
      message: "Gateway withdraw failed",
      error: error.response?.data || error.message
    });
  }
};

exports.getTransactions = async (req, res) => {
  try {
    const response = await axios.get(
      `${process.env.TRANSACTION_SERVICE_URL}/api/transactions/${req.params.accountNumber}`
    );

    return res.json(response.data);
  } catch (error) {
    return res.status(error.response?.status || 500).json({
      success: false,
      message: "Gateway transactions failed",
      error: error.response?.data || error.message
    });
  }
};