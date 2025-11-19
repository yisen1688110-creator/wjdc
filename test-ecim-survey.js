// 测试ECIM S.A.问卷系统
async function testEcimSurveySystem() {
  const testData = {
    whatsapp: "+525512345678",
    name: "Alejandro Ramírez",
    brokerId: "BRK-00123",
    company: "ECIM Capital S.A.",
    role: "资管",
    aum: "20–100M",
    needs: ["股票 / ETF 交易", "API / FIX 接入", "量化回测与绩效看板"],
    timeline: "3–5 周",
    source: "TradeStation 或 ECIM 推荐",
    note: "希望先接入仿真环境进行测试"
  };

  try {
    console.log('🚀 开始测试ECIM S.A.问卷系统...\n');
    
    // 测试表单验证
    console.log('1️⃣ 测试表单验证逻辑');
    const phoneRegex = /^\+?\d{8,15}$/;
    console.log(`   WhatsApp格式测试: ${phoneRegex.test(testData.whatsapp) ? '✅' : '❌'}`);
    console.log(`   必填字段检查: ${testData.whatsapp && testData.name && testData.brokerId ? '✅' : '❌'}\n`);

    // 测试API提交
    console.log('2️⃣ 测试后端API提交');
    const response = await fetch('http://localhost:3001/api/ecim-survey', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    const result = await response.json();
    console.log('   API响应:', result);

    if (response.ok) {
      console.log('   ✅ 问卷提交API测试通过\n');
    } else {
      console.log('   ❌ 问卷提交API测试失败:', result.error || result.message, '\n');
      return;
    }

    // 测试数据获取
    console.log('3️⃣ 测试数据获取API');
    const getResponse = await fetch('http://localhost:3001/api/ecim-survey');
    const data = await getResponse.json();
    
    if (getResponse.ok) {
      console.log(`   ✅ 成功获取${data.data?.length || 0}条问卷数据\n`);
    } else {
      console.log('   ❌ 数据获取失败:', data.error, '\n');
    }

    console.log('🏁 所有测试完成！系统运行正常。');
    
  } catch (error) {
    console.error('❌ 系统测试错误:', error.message);
    console.log('💡 请确保：');
    console.log('   - 后端服务器已启动 (npm run server:dev)');
    console.log('   - MongoDB服务正在运行');
    console.log('   - 网络连接正常');
  }
}

// 运行测试
setTimeout(() => {
  testEcimSurveySystem();
}, 2000); // 等待服务器启动