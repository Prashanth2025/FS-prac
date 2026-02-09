export let primeController = async (req, res) => {
  try {
    let { num } = req.body;
    function prime(n) {
      if (n === 2) return true;
      if (n <= 1) return false;
      if (n % 2 === 0) return false;

      for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) return false;
      }
      return true;
    }
    let isPrime = prime(Number(num));

    function Primegen(n) {
      let arr = [];
      for (let i = 2; i <= n; i++) {
        let isPrime = true;
        if (!prime(i)) {
          isPrime = false;
        }
        if (isPrime) {
          arr[arr.length] = i;
        }
      }
      return arr;
    }
    let genprime = Primegen(Number(num));

    res.status(200).json({ msg: isPrime, result: genprime });
  } catch (error) {
    res.status(500).json({ msg: "server side error" });
  }
};

export let palController = async (req, res) => {
  try {
    let { num } = req.body;
    function isPalindrome(n) {
      let og = n;
      let reversed = 0;
      while (n > 0) {
        let lastDigit = n % 10;
        reversed = reversed * 10 + lastDigit;
        n = Math.floor(n / 10);
      }
      if (reversed !== og) {
        return false;
      }
      return true;
    }
    let pali = isPalindrome(Number(num));
    res.status(200).json({ msg: pali });
  } catch (err) {
    res.status(500).json({ msg: " internal server side error" });
  }
};
