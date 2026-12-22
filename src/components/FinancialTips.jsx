import { useState, useEffect } from "react";
import { FaMoneyCheckAlt } from "react-icons/fa";
import { GiTakeMyMoney } from "react-icons/gi";
const financialTips = [
  {
    tip: "Investing",
    quote:
      "The stock market is designed to transfer money from the Active to the Patient.",
    expert: "Warren Buffett",
  },
  {
    tip: "Financial Education",
    quote: "An investment in knowledge pays the best interest.",
    expert: "Benjamin Franklin",
  },
  {
    tip: "Research",
    quote: "Know what you own, and know why you own it.",
    expert: "Peter Lynch",
  },
  {
    tip: "Patience",
    quote:
      "The big money is not in the buying and selling, but in the waiting.",
    expert: "Charlie Munger",
  },
  {
    tip: "Index Investing",
    quote: "Don't look for the needle in the haystack. Just buy the haystack.",
    expert: "John C. Bogle",
  },
  {
    tip: "Risk Management",
    quote: "Risk comes from not knowing what you're doing.",
    expert: "Warren Buffett",
  },
  {
    tip: "Saving",
    quote: "Beware of little expenses; a small leak will sink a great ship.",
    expert: "Benjamin Franklin",
  },
  {
    tip: "Long-term Investing",
    quote:
      "Invest for the long haul. Don't get too greedy and don't get too scared.",
    expert: "Shelby M.C. Davis",
  },
  {
    tip: "Value Investing",
    quote:
      "The intelligent investor is a realist who sells to optimists and buys from pessimists.",
    expert: "Benjamin Graham",
  },
  {
    tip: "Consistency",
    quote:
      "Regardless of what happens in the markets, stick to your investment program.",
    expert: "John C. Bogle",
  },
];

const FinancialTips = () => {
  const [showQuote, setShowQuote] = useState(financialTips[0]);
  const { tip, quote, expert } = showQuote;

  useEffect(() => {
    setInterval(() => {
      setShowQuote(
        financialTips[Math.floor(Math.random() * financialTips.length)],
      );
    }, 3000);
  }, []);

  // console.log(data)

  return (
    <div
      className="d-flex flex-column justify-content-center"
      style={{ minHeight: "100%" }}
    > <div className="mb-5">
        <GiTakeMyMoney className="text-success" style={{ fontSize: 150+"px"}}/>
        <div>Watch your money grow</div>
    </div>
      <h4>{tip}</h4>
      <div className="fw-bolder">{quote}</div>
      <p>-{expert}</p>
    </div>
  );
};

export default FinancialTips;
