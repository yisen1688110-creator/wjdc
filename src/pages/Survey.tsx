import SurveyForm from '../components/SurveyForm';

const Survey = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* 品牌LOGO区 */}
        <div className="text-center mb-8">
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">ECIM S.A.</h1>
            <div className="w-16 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <p className="text-lg text-gray-600 mb-2">多资产执行 · FIX/API · 低时延连接</p>
          <p className="text-sm text-gray-500">服务券商、资管、量化与家族办公室</p>
        </div>

        {/* 问卷标题区 */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">合作意向问卷（仅需 30 秒）</h2>
            <p className="text-gray-600 mb-4">
              为了更精准为您提供交易平台、API 接入与量化服务，请填写以下基本信息。
            </p>
            <p className="text-sm text-gray-500">
              我们严格遵守 CNBV 监管要求与数据保密条款。
            </p>
          </div>

          <SurveyForm />
        </div>

        {/* 底部信息 */}
        <div className="text-center text-xs text-gray-400">
          <p>对齐 CNBV 合规与零信任安全框架</p>
          <p className="mt-1">© 2024 ECIM S.A. 版权所有</p>
        </div>
      </div>
    </div>
  );
};

export default Survey;