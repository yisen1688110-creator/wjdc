// 测试API接口
async function testSurveyAPI() {
  const testData = {
    whatsapp: "+8613800138000",
    name: "测试用户",
    brokerId: "BR123456",
    company: "测试公司",
    aum: "5-20M",
    role: "资管",
    needs: ["交易（股票/期权/期货/外汇/数字资产）", "API 接入"],
    timeline: "1-2周",
    source: "Google"
  };

  try {
    console.log('正在测试问卷提交API...');
    
    const response = await fetch('http://localhost:3001/api/survey', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    const result = await response.json();
    console.log('API响应:', result);

    if (response.ok) {
      console.log('✅ 问卷提交API测试通过');
    } else {
      console.log('❌ 问卷提交API测试失败:', result.message);
    }
  } catch (error) {
    console.error('❌ API测试错误:', error);
  }
}

// 测试验证规则
function testValidation() {
  console.log('\n正在测试验证规则...');
  
  const testCases = [
    {
      name: "有效的WhatsApp号码",
      value: "+8613800138000",
      pattern: /^\+?[1-9]\d{7,14}$/,
      expected: true
    },
    {
      name: "无效的WhatsApp号码（过短）",
      value: "123",
      pattern: /^\+?[1-9]\d{7,14}$/,
      expected: false
    },
    {
      name: "有效的经纪人ID",
      value: "BR123456",
      pattern: /^[A-Za-z0-9]{6,20}$/,
      expected: true
    },
    {
      name: "无效的经纪人ID（过短）",
      value: "BR12",
      pattern: /^[A-Za-z0-9]{6,20}$/,
      expected: false
    }
  ];

  testCases.forEach(testCase => {
    const result = testCase.pattern.test(testCase.value);
    const status = result === testCase.expected ? '✅' : '❌';
    console.log(`${status} ${testCase.name}: ${result}`);
  });
}

// 运行所有测试
async function runAllTests() {
  console.log('🚀 开始ECIM问卷调查系统测试\n');
  
  // 等待服务器启动
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  testValidation();
  await testSurveyAPI();
  
  console.log('\n🏁 测试完成');
}

runAllTests();