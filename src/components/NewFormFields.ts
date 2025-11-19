// 新的表单字段定义 - 中文版本
export const formFieldsChinese = {
  // 第一部分：基本信息
  age: {
    label: "您的年龄段是？",
    options: [
      "A. 18–25 岁",
      "B. 26–35 岁", 
      "C. 36–45 岁",
      "D. 46–60 岁",
      "E. 60 岁以上"
    ]
  },
  
  incomeSource: {
    label: "您目前的主要收入来源是？（可多选）",
    options: [
      "A. 工资/薪水",
      "B. 自主创业/企业经营收入",
      "C. 投资收益（股票/基金/外汇等）",
      "D. 房租、版税等被动收入",
      "E. 其他（请说明：_______）"
    ]
  },
  
  // 第二部分：投资经验
  investmentExperience: {
    label: "您之前是否有过投资经验？",
    options: [
      "A. 完全没有",
      "B. 有过少量尝试（金额较小、非持续）",
      "C. 有持续投资经历（每月/每季度定投或交易）",
      "D. 专业/半专业投资者（有系统策略或相关从业/学习背景）"
    ]
  },
  
  investmentTypes: {
    label: "您过去接触过哪些类型的投资？（可多选）",
    options: [
      "A. 银行存款、定存",
      "B. 债券、债券基金",
      "C. 股票、股票基金",
      "D. 外汇、差价合约（CFD）",
      "E. 加密货币（如比特币、以太坊等）",
      "F. 其他（请说明：_______）"
    ]
  },
  
  // 第三部分：投资预算与风险
  investmentBudget: {
    label: "在 Plan Cruz de Abundancia 7x 中，您可以接受的单次投资预算区间（以墨西哥比索 MXN 计）大致为？",
    options: [
      "A. 少于 20,000 MXN",
      "B. 20,000 – 100,000 MXN",
      "C. 100,000 – 400,000 MXN", 
      "D. 400,000 – 1,000,000 MXN",
      "E. 高于 1,000,000 MXN"
    ]
  },
  
  riskTolerance: {
    label: "如果一项投资在一年内出现短期亏损，您能接受的大致回撤幅度是？",
    options: [
      "A. 不能接受任何亏损，希望本金基本不变",
      "B. 最多可以承受 5% 以内的浮亏",
      "C. 可以承受 5%–15% 的浮亏",
      "D. 可以承受 15%–30% 的浮亏",
      "E. 只要长期有机会获得更高收益，短期波动可以接受"
    ]
  },
  
  liquidityRequirement: {
    label: "您对资金流动性的要求是？（资金被占用的可接受时间）",
    options: [
      "A. 随时需要，最好可以快速赎回",
      "B. 可以接受 3–6 个月不动用",
      "C. 可以接受 6–12 个月不动用",
      "D. 可以接受 1–3 年不动用",
      "E. 超过 3 年也可以，只要回报合适"
    ]
  },
  
  // 第四部分：收益期望
  returnExpectation: {
    label: "您对投资收益的期望更接近以下哪一项？",
    options: [
      "A. 略高于定存收益即可，更看重安全",
      "B. 收益与风险适中，稳健增长",
      "C. 接受一定波动，期待较高回报",
      "D. 可以承受高波动，希望追求更高的长期收益"
    ]
  },
  
  marketReaction: {
    label: "在面对市场波动时，您的典型反应是？",
    options: [
      "A. 一有下跌就非常紧张，倾向于立刻卖出",
      "B. 会紧张，但一般选择观望一段时间",
      "C. 理解市场波动是常态，会根据计划调整仓位",
      "D. 把波动视为机会，主动寻找加仓点位"
    ]
  },
  
  // 第五部分：参与目标
  participationGoals: {
    label: "您参与 Plan Cruz de Abundancia 7x 的主要目标是什么？（可多选）",
    options: [
      "A. 资产保值，对抗通胀",
      "B. 获得额外被动收入",
      "C. 中长期资产增值",
      "D. 学习系统化投资方法",
      "E. 为退休/子女教育等长期目标做准备"
    ]
  },
  
  // 第六部分：合作方式
  cooperationMethod: {
    label: "在投资过程中，您更希望与我们的合作方式是？",
    options: [
      "A. 由团队提供完整方案，我主要\"托管式\"参与",
      "B. 希望定期收到简明报告，了解大方向和结果",
      "C. 希望了解策略逻辑与关键数据，参与部分决策",
      "D. 希望深度参与，定期沟通策略与市场观点"
    ]
  },
  
  // 第七部分：信息推送
  informationPreference: {
    label: "您是否愿意在后续沟通中，接受以下形式的信息推送？（可多选）",
    options: [
      "A. 市场简报与策略观点",
      "B. 关于 Plan Cruz de Abundancia 7x 的进展与回顾",
      "C. 投资基础知识与风险教育内容",
      "D. 一对一沟通/线上说明会邀请",
      "E. 暂时不需要任何额外信息"
    ]
  }
};

// 对应的英文翻译
export const formFieldsEnglish = {
  age: {
    label: "What is your age range?",
    options: [
      "A. 18–25 years old",
      "B. 26–35 years old", 
      "C. 36–45 years old",
      "D. 46–60 years old",
      "E. Over 60 years old"
    ]
  },
  
  incomeSource: {
    label: "What is your current main source of income? (Multiple choice)",
    options: [
      "A. Salary/Wages",
      "B. Self-employment/Business income",
      "C. Investment income (stocks/funds/forex, etc.)",
      "D. Passive income (rent, royalties, etc.)",
      "E. Other (please specify: _______)"
    ]
  },
  
  investmentExperience: {
    label: "Do you have any previous investment experience?",
    options: [
      "A. No experience at all",
      "B. Some minor attempts (small amounts, non-continuous)",
      "C. Continuous investment experience (monthly/quarterly investments or trading)",
      "D. Professional/semi-professional investor (with systematic strategy or related background)"
    ]
  },
  
  investmentTypes: {
    label: "What types of investments have you been exposed to? (Multiple choice)",
    options: [
      "A. Bank deposits, time deposits",
      "B. Bonds, bond funds",
      "C. Stocks, stock funds",
      "D. Forex, CFDs (Contracts for Difference)",
      "E. Cryptocurrencies (such as Bitcoin, Ethereum, etc.)",
      "F. Other (please specify: _______)"
    ]
  },
  
  investmentBudget: {
    label: "In Plan Cruz de Abundancia 7x, what is your acceptable single investment budget range (in Mexican Pesos MXN)?",
    options: [
      "A. Less than 20,000 MXN",
      "B. 20,000 – 100,000 MXN",
      "C. 100,000 – 400,000 MXN", 
      "D. 400,000 – 1,000,000 MXN",
      "E. More than 1,000,000 MXN"
    ]
  },
  
  riskTolerance: {
    label: "If an investment experiences short-term losses within a year, what drawdown range can you accept?",
    options: [
      "A. Cannot accept any losses, hope principal remains basically unchanged",
      "B. Can accept up to 5% floating losses",
      "C. Can accept 5%–15% floating losses",
      "D. Can accept 15%–30% floating losses",
      "E. As long as there's opportunity for higher long-term returns, short-term fluctuations are acceptable"
    ]
  },
  
  liquidityRequirement: {
    label: "What are your requirements for fund liquidity? (Acceptable time for funds to be tied up)",
    options: [
      "A. Need access anytime, preferably quick redemption",
      "B. Can accept not using for 3–6 months",
      "C. Can accept not using for 6–12 months",
      "D. Can accept not using for 1–3 years",
      "E. More than 3 years is acceptable as long as returns are appropriate"
    ]
  },
  
  returnExpectation: {
    label: "Which of the following is closer to your expectation for investment returns?",
    options: [
      "A. Slightly higher than fixed deposit returns, focus on safety",
      "B. Moderate returns with moderate risk, steady growth",
      "C. Accept certain fluctuations, expect higher returns",
      "D. Can accept high volatility, hope to pursue higher long-term returns"
    ]
  },
  
  marketReaction: {
    label: "When facing market volatility, what is your typical reaction?",
    options: [
      "A. Very nervous at any decline, tend to sell immediately",
      "B. Will be nervous, but generally choose to wait and see for a while",
      "C. Understand market volatility is normal, will adjust positions according to plan",
      "D. See volatility as opportunity, actively look for adding positions"
    ]
  },
  
  participationGoals: {
    label: "What are your main goals for participating in Plan Cruz de Abundancia 7x? (Multiple choice)",
    options: [
      "A. Asset preservation, hedge against inflation",
      "B. Obtain additional passive income",
      "C. Medium to long-term asset appreciation",
      "D. Learn systematic investment methods",
      "E. Prepare for long-term goals such as retirement/children's education"
    ]
  },
  
  cooperationMethod: {
    label: "In the investment process, how would you prefer to cooperate with us?",
    options: [
      "A. Team provides complete plan, I mainly participate in 'custodial' mode",
      "B. Hope to receive concise reports regularly, understand general direction and results",
      "C. Hope to understand strategy logic and key data, participate in some decisions",
      "D. Hope to participate deeply, communicate strategy and market views regularly"
    ]
  },
  
  informationPreference: {
    label: "Are you willing to accept the following forms of information push in subsequent communications? (Multiple choice)",
    options: [
      "A. Market briefings and strategy views",
      "B. Progress and review of Plan Cruz de Abundancia 7x",
      "C. Investment basics and risk education content",
      "D. One-on-one communication/online meeting invitations",
      "E. Don't need any additional information for now"
    ]
  }
};