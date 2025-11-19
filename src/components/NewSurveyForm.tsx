import { useState } from 'react';
import { formFieldsEnglish } from './NewFormFields';

interface NewSurveyFormProps {
  language: 'es' | 'en';
  onSubmit: (data: any) => void;
  submitting: boolean;
  // 必填字段的值和回调
  requiredFields: {
    whatsapp: string;
    name: string;
    brokerId: string;
  };
  onRequiredFieldChange: (field: string, value: string) => void;
}

export default function NewSurveyForm({ language, onSubmit, submitting, requiredFields, onRequiredFieldChange }: NewSurveyFormProps) {
  const fields = formFieldsEnglish;
  const [formData, setFormData] = useState({
    age: '',
    incomeSource: [] as string[],
    investmentExperience: '',
    investmentTypes: [] as string[],
    investmentBudget: '',
    riskTolerance: '',
    liquidityRequirement: '',
    returnExpectation: '',
    marketReaction: '',
    participationGoals: [] as string[],
    cooperationMethod: '',
    informationPreference: [] as string[],
    additionalInfo: ''
  });

  const handleRadioChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCheckboxToggle = (field: keyof typeof formData, value: string) => {
    const current = (formData[field] as string[]) || [];
    const exists = current.includes(value);
    const next = exists ? current.filter(v => v !== value) : [...current, value];
    setFormData(prev => ({ ...prev, [field]: next }));
  };

  const handleTextChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="bg-slate-900/30 border border-slate-700/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
          <span className="w-8 h-8 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
          {language === 'es' ? 'Información Básica' : 'Basic Information'}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          <div>
            <label className="block text-sm lg:text-base font-medium text-white mb-2 lg:mb-3">
              {language === 'es' ? 'Número de WhatsApp' : 'WhatsApp Number'} <span className="text-amber-400">*</span>
            </label>
            <input
              type="tel"
              className="w-full text-sm lg:text-base rounded-xl bg-slate-950/60 border border-slate-600 px-3 lg:px-4 py-2 lg:py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
              placeholder={language === 'es' ? '+52 1 234 567 8900' : '+1 234 567 8900'}
              value={requiredFields.whatsapp}
              onChange={(e) => onRequiredFieldChange('whatsapp', e.target.value)}
              required
            />
            <p className="mt-1 lg:mt-2 text-xs lg:text-sm text-slate-400">
              {language === 'es' ? 'Para coordinación eficiente y actualizaciones de estado' : 'For efficient coordination and status updates'}
            </p>
          </div>
          <div>
            <label className="block text-sm lg:text-base font-medium text-white mb-2 lg:mb-3">
              {language === 'es' ? 'Nombre Completo' : 'Full Name'} <span className="text-amber-400">*</span>
            </label>
            <input
              type="text"
              className="w-full text-sm lg:text-base rounded-xl bg-slate-950/60 border border-slate-600 px-3 lg:px-4 py-2 lg:py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
              placeholder={language === 'es' ? 'Juan Pérez' : 'John Smith'}
              value={requiredFields.name}
              onChange={(e) => onRequiredFieldChange('name', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm lg:text-base font-medium text-white mb-2 lg:mb-3">
              {language === 'es' ? 'ID de Broker' : 'Broker ID'} <span className="text-amber-400">*</span>
            </label>
            <input
              type="text"
              className="w-full text-sm lg:text-base rounded-xl bg-slate-950/60 border border-slate-600 px-3 lg:px-4 py-2 lg:py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
              placeholder={language === 'es' ? 'Ingrese su ID de broker' : 'Enter your broker ID'}
              value={requiredFields.brokerId}
              onChange={(e) => onRequiredFieldChange('brokerId', e.target.value)}
              required
            />
          </div>
        </div>
      </div>

      <div className="bg-slate-900/30 border border-slate-700/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
          <span className="w-8 h-8 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
          {language === 'es' ? 'Experiencia de Inversión' : 'Investment Experience'}
        </h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm lg:text-base font-medium text-white mb-3">{fields.investmentExperience.label}</label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {fields.investmentExperience.options.map(opt => (
                <label key={opt} className="flex items-center space-x-2 text-slate-200">
                  <input type="radio" name="investmentExperience" value={opt} checked={formData.investmentExperience === opt} onChange={(e) => handleRadioChange('investmentExperience', e.target.value)} className="text-amber-500" />
                  <span className="text-sm lg:text-base">{opt}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm lg:text-base font-medium text-white mb-3">{fields.investmentTypes.label}</label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {fields.investmentTypes.options.map(opt => (
                <label key={opt} className="flex items-center space-x-2 text-slate-200">
                  <input type="checkbox" value={opt} checked={formData.investmentTypes.includes(opt)} onChange={() => handleCheckboxToggle('investmentTypes', opt)} className="text-amber-500" />
                  <span className="text-sm lg:text-base">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/30 border border-slate-700/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
          <span className="w-8 h-8 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
          {language === 'es' ? 'Presupuesto y Riesgo' : 'Investment Budget & Risk'}
        </h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm lg:text-base font-medium text-white mb-3">{fields.investmentBudget.label}</label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {fields.investmentBudget.options.map(opt => (
                <label key={opt} className="flex items-center space-x-2 text-slate-200">
                  <input type="radio" name="investmentBudget" value={opt} checked={formData.investmentBudget === opt} onChange={(e) => handleRadioChange('investmentBudget', e.target.value)} className="text-amber-500" />
                  <span className="text-sm lg:text-base">{opt}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm lg:text-base font-medium text-white mb-3">{fields.riskTolerance.label}</label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {fields.riskTolerance.options.map(opt => (
                <label key={opt} className="flex items-center space-x-2 text-slate-200">
                  <input type="radio" name="riskTolerance" value={opt} checked={formData.riskTolerance === opt} onChange={(e) => handleRadioChange('riskTolerance', e.target.value)} className="text-amber-500" />
                  <span className="text-sm lg:text-base">{opt}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm lg:text-base font-medium text-white mb-3">{fields.liquidityRequirement.label}</label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {fields.liquidityRequirement.options.map(opt => (
                <label key={opt} className="flex items-center space-x-2 text-slate-200">
                  <input type="radio" name="liquidityRequirement" value={opt} checked={formData.liquidityRequirement === opt} onChange={(e) => handleRadioChange('liquidityRequirement', e.target.value)} className="text-amber-500" />
                  <span className="text-sm lg:text-base">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/30 border border-slate-700/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
          <span className="w-8 h-8 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center text-sm font-bold mr-3">4</span>
          {language === 'es' ? 'Expectativas de Retorno' : 'Return Expectations'}
        </h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm lg:text-base font-medium text-white mb-3">{fields.returnExpectation.label}</label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {fields.returnExpectation.options.map(opt => (
                <label key={opt} className="flex items-center space-x-2 text-slate-200">
                  <input type="radio" name="returnExpectation" value={opt} checked={formData.returnExpectation === opt} onChange={(e) => handleRadioChange('returnExpectation', e.target.value)} className="text-amber-500" />
                  <span className="text-sm lg:text-base">{opt}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm lg:text-base font-medium text-white mb-3">{fields.marketReaction.label}</label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {fields.marketReaction.options.map(opt => (
                <label key={opt} className="flex items-center space-x-2 text-slate-200">
                  <input type="radio" name="marketReaction" value={opt} checked={formData.marketReaction === opt} onChange={(e) => handleRadioChange('marketReaction', e.target.value)} className="text-amber-500" />
                  <span className="text-sm lg:text-base">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/30 border border-slate-700/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
          <span className="w-8 h-8 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center text-sm font-bold mr-3">5</span>
          {language === 'es' ? 'Objetivos de Participación' : 'Participation Goals'}
        </h3>
        <div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {fields.participationGoals.options.map(opt => (
              <label key={opt} className="flex items-center space-x-2 text-slate-200">
                <input type="checkbox" value={opt} checked={formData.participationGoals.includes(opt)} onChange={() => handleCheckboxToggle('participationGoals', opt)} className="text-amber-500" />
                <span className="text-sm lg:text-base">{opt}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-900/30 border border-slate-700/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
          <span className="w-8 h-8 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center text-sm font-bold mr-3">6</span>
          {language === 'es' ? 'Método de Cooperación' : 'Cooperation Method'}
        </h3>
        <div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {fields.cooperationMethod.options.map(opt => (
              <label key={opt} className="flex items-center space-x-2 text-slate-200">
                <input type="radio" name="cooperationMethod" value={opt} checked={formData.cooperationMethod === opt} onChange={(e) => handleRadioChange('cooperationMethod', e.target.value)} className="text-amber-500" />
                <span className="text-sm lg:text-base">{opt}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-900/30 border border-slate-700/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
          <span className="w-8 h-8 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center text-sm font-bold mr-3">7</span>
          {language === 'es' ? 'Información Adicional' : 'Additional Information'}
        </h3>
        <textarea
          className="w-full text-sm lg:text-base rounded-xl bg-slate-950/60 border border-slate-600 px-3 lg:px-4 py-2 lg:py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
          rows={4}
          placeholder={language === 'es' ? '¿Objetivos específicos, preguntas o comentarios?' : 'Specific objectives, questions or comments?'}
          value={formData.additionalInfo}
          onChange={(e) => handleTextChange('additionalInfo', e.target.value)}
        />
      </div>

      <div className="text-center">
        <button
          type="submit"
          disabled={submitting}
          className={`bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:from-slate-600 disabled:to-slate-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:cursor-not-allowed ${submitting ? 'animate-pulse' : ''}`}
        >
          {submitting ? 
            (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {language === 'es' ? 'Enviando...' : 'Submitting...'}
              </span>
            ) : 
            (language === 'es' ? 'Enviar Cuestionario' : 'Submit Survey')
          }
        </button>
        {submitting && (
          <p className="mt-3 text-sm text-slate-400">
            {language === 'es' ? 'Por favor espere...' : 'Please wait...'}
          </p>
        )}
      </div>
    </form>
  );
}