import { useState } from 'react';
import { useForm } from 'react-hook-form';

interface FormData {
  whatsapp: string;
  name: string;
  brokerId: string;
  company: string;
  aum: string;
  role: string;
  needs: string[];
  timeline: string;
  source: string;
}

const SurveyForm = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/survey', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        reset();
      } else {
        const error = await response.json();
        alert(error.message || '提交失败，请重试');
      }
    } catch (error) {
      alert('网络错误，请检查网络连接');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">提交成功！</h2>
        <p className="text-gray-600 mb-4">我们会通过WhatsApp与您联系，感谢您的填写。</p>
        <button
          onClick={() => setSubmitSuccess(false)}
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          重新填写
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* 必填字段 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          WhatsApp（必填）<span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('whatsapp', { 
            required: '请输入WhatsApp号码',
            pattern: {
              value: /^\+?[1-9]\d{7,14}$/,
              message: '请输入有效的WhatsApp号码（8-15位数字，可包含国家区号）'
            }
          })}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.whatsapp ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="请输入WhatsApp号码"
        />
        {errors.whatsapp && (
          <p className="text-red-500 text-sm mt-1">{errors.whatsapp.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          姓名（Nombre）（必填）<span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('name', { 
            required: '请输入姓名',
            minLength: {
              value: 2,
              message: '姓名至少需要2个字符'
            },
            maxLength: {
              value: 50,
              message: '姓名不能超过50个字符'
            }
          })}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="请输入您的姓名"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          经纪人 ID（Broker ID）（必填）<span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('brokerId', { 
            required: '请输入经纪人ID',
            pattern: {
              value: /^[A-Za-z0-9]{6,20}$/,
              message: '经纪人ID必须是6-20位的字母或数字'
            }
          })}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.brokerId ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="请输入经纪人ID"
        />
        {errors.brokerId && (
          <p className="text-red-500 text-sm mt-1">{errors.brokerId.message}</p>
        )}
      </div>

      {/* 可选字段 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          公司名称
        </label>
        <input
          type="text"
          {...register('company', { maxLength: 100 })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="请输入公司名称（可选）"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          AUM 规模
        </label>
        <select
          {...register('aum')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">请选择资产规模</option>
          <option value="<5M">&lt;5M</option>
          <option value="5-20M">5-20M</option>
          <option value="20-100M">20-100M</option>
          <option value="100M+">100M+</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          您属于哪一类？
        </label>
        <select
          {...register('role')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">请选择您的角色</option>
          <option value="资管">资管</option>
          <option value="做市">做市</option>
          <option value="券商">券商</option>
          <option value="量化团队">量化团队</option>
          <option value="个人">个人</option>
          <option value="家族办公室">家族办公室</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          业务需求
        </label>
        <div className="space-y-2">
          {['交易（股票/期权/期货/外汇/数字资产）', 'API 接入', 'FIX', 'RWA', '量化工具'].map((need) => (
            <label key={need} className="flex items-center">
              <input
                type="checkbox"
                {...register('needs')}
                value={need}
                className="mr-2 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{need}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          预计接入时间
        </label>
        <select
          {...register('timeline')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">请选择预计接入时间</option>
          <option value="1-2周">1-2周</option>
          <option value="3-4周">3-4周</option>
          <option value="1个月以上">1个月以上</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          信息来源
        </label>
        <select
          {...register('source')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">请选择信息来源</option>
          <option value="Google">Google</option>
          <option value="Referral">Referral</option>
          <option value="WhatsApp">WhatsApp</option>
          <option value="联合路演">联合路演</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isSubmitting ? '提交中...' : '提交问卷'}
      </button>
    </form>
  );
};

export default SurveyForm;