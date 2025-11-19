import { useState } from 'react';
import NewSurveyForm from '../components/NewSurveyForm';

type Language = 'es' | 'en';

// 完整的翻译内容接口
type TranslationContent = {
  brand: {
    title: string;
    subtitle: string;
    location: string;
    license: string;
    regulatory: string;
    exchange: string;
  };
  about: {
    title: string;
    heading: string;
    description: string;
    services: {
      execution: { title: string; desc: string };
      api: { title: string; desc: string };
      compliance: { title: string; desc: string };
    };
    process: string;
    steps: string[];
  };
  form: {
    title: string;
    subtitle: string;
    features: {
      quick: { value: string; label: string };
      response: { value: string; label: string };
      compliance: { value: string; label: string };
    };
    privacy: string;
    required: string;
    sections: {
      basic: string;
      goals: string;
      preferences: string;
      other: string;
    };
    fields: {
      whatsapp: { label: string; placeholder: string; help: string };
      name: { label: string; placeholder: string };
      brokerId: { label: string; placeholder: string };
      country: { label: string; placeholder: string };
      city: { label: string; placeholder: string };
      goals: { label: string; placeholder: string };
      investmentRange: { label: string; placeholder: string; help: string };
      riskProfile: { label: string; placeholder: string };
      participationFrequency: { label: string; placeholder: string };
      preferredTime: { label: string; placeholder: string };
      guidanceType: { label: string; placeholder: string };
      note: { label: string; placeholder: string };
    };
    submit: {
      title: string;
      description: string;
      button: string;
      submitting: string;
    };
    footer: {
      compliance: string;
      security: string;
      response: string;
    };
  };
  stats: {
    founded: { value: string; label: string; sub: string };
    clients: { value: string; label: string; sub: string };
    success: { value: string; label: string; sub: string };
    support: { value: string; label: string; sub: string };
  };
  footer: {
    regulatory: {
      title: string;
      items: string[];
    };
    technology: {
      title: string;
      items: string[];
    };
    contact: {
      title: string;
      address: string;
      email: string;
      phone: string;
      website: string;
    };
    copyright: string;
    privacy: string;
  };
  validation: {
    required: string;
    phoneFormat: string;
    submitError: string;
    submitSuccess: string;
  };
};

type Translations = {
  es: TranslationContent;
  en: TranslationContent;
};

// 完整的翻译内容
const translations: Translations = {
  es: {
    brand: {
      title: "ECIM S.A.",
      subtitle: "Plan Cruz de Abundancia 7x · Servicios Financieros Integrales",
      location: "🇲🇽 Ciudad de México, D.F.",
      license: "Registro: ECIM-2018-SA",
      regulatory: "Servicio Registrado",
      exchange: "Asesoría Financiera Personalizada"
    },
    about: {
      title: "Acerca de Plan Cruz de Abundancia 7x",
      heading: "Programa de Prosperidad Financiera",
      description: "El Plan Cruz de Abundancia 7x es un programa integral diseñado para ayudarle a alcanzar sus metas financieras a través de una estrategia estructurada de 7 pasos. Ofrecemos asesoría personalizada y acompañamiento continuo para maximizar su potencial de éxito.",
      services: {
        execution: { 
          title: "Asesoría Personalizada", 
          desc: "Acompañamiento individualizado a lo largo de los 7 pasos del plan, adaptado a sus objetivos específicos" 
        },
        api: { 
          title: "Estrategia Estructurada", 
          desc: "Metodología probada de 7 fases diseñada para optimizar sus resultados financieros de manera sistemática" 
        },
        compliance: { 
          title: "Seguimiento Profesional", 
          desc: "Monitoreo constante de su progreso con ajustes personalizados para asegurar el cumplimiento de sus metas" 
        }
      },
      process: "Proceso del Plan 7x",
      steps: [
        "Complete el cuestionario de participación para evaluar su perfil",
        "Nuestro equipo analiza sus objetivos y diseña su plan personalizado",
        "Reciba su estrategia de 7 pasos adaptada a sus necesidades específicas",
        "Inicie el programa con soporte profesional continuo",
        "Alcance sus metas de prosperidad financiera con nuestro acompañamiento dedicado"
      ]
    },
    form: {
      title: "Plan Cruz de Abundancia 7x",
      subtitle: "Cuestionario de Participación",
      features: {
        quick: { value: "48h", label: "Respuesta Rápida" },
        response: { value: "Personalizado", label: "Plan Personalizado" },
        compliance: { value: "Seguro", label: "Proceso Seguro" }
      },
      privacy: "🔒 Su información está protegida y solo se utiliza para evaluar su participación en el Plan Cruz de Abundancia 7x.",
      required: "* Requerido",
      sections: {
        basic: "Información Personal (Requerida)",
        goals: "Objetivos y Metas",
        preferences: "Preferencias del Programa",
        other: "Información Adicional"
      },
      fields: {
        whatsapp: { 
          label: "Número de WhatsApp", 
          placeholder: "+52 1 234 567 8900", 
          help: "Para coordinación eficiente y actualizaciones de estado" 
        },
        name: { 
          label: "Nombre Completo", 
          placeholder: "Juan Pérez" 
        },
        brokerId: { 
          label: "ID de Broker", 
          placeholder: "Ingrese su ID de broker" 
        },
        country: { 
          label: "País de Residencia", 
          placeholder: "Seleccione su país" 
        },
        city: { 
          label: "Ciudad", 
          placeholder: "Ciudad de residencia" 
        },
        goals: { 
          label: "Objetivos Financieros", 
          placeholder: "Seleccione sus objetivos principales" 
        },
        investmentRange: { 
          label: "Rango de Inversión", 
          placeholder: "Seleccione rango de inversión inicial", 
          help: "Ayuda a personalizar su plan de prosperidad" 
        },
        riskProfile: { 
          label: "Perfil de Riesgo", 
          placeholder: "Seleccione su perfil de riesgo" 
        },
        participationFrequency: { 
          label: "Frecuencia de Participación", 
          placeholder: "¿Con qué frecuencia desea participar?" 
        },
        preferredTime: { 
          label: "Horario Preferido", 
          placeholder: "Seleccione su horario preferido" 
        },
        guidanceType: { 
          label: "Tipo de Asesoría", 
          placeholder: "Seleccione tipo de asesoría deseada" 
        },
        note: { 
          label: "Notas Adicionales", 
          placeholder: "¿Objetivos específicos, preguntas o comentarios?" 
        }
      },
      submit: {
        title: "Enviar Solicitud para Plan Cruz de Abundancia 7x",
        description: "Nuestro equipo especializado revisará su perfil y le contactará en 48 horas para iniciar su programa personalizado.",
        button: "Enviar Cuestionario de Participación",
        submitting: "Enviando..."
      },
      footer: {
        compliance: "🇲🇽 Cumplimiento CNBV · Protección de Datos · Auditoría Anual",
        security: "🔒 Seguridad: Arquitectura Zero-Trust · Cifrado AES-256 · Monitoreo 24/7",
        response: "⚡ Respuesta: SLA 24h · Soporte Dedicado · Gestión de Cuenta Personal"
      }
    },
    stats: {
      founded: { value: "2024", label: "Lanzamiento del Programa", sub: "Plan Cruz de Abundancia 7x" },
      clients: { value: "500+", label: "Miembros Activos", sub: "Comunidad en Crecimiento" },
      success: { value: "95%", label: "Tasa de Éxito", sub: "Satisfacción de Miembros" },
      support: { value: "24/7", label: "Soporte Disponible", sub: "Cobertura Global" }
    },
    footer: {
      regulatory: {
        title: "Cumplimiento Regulatorio",
        items: [
          "Marco Regulatorio CNBV Fintech",
          "Miembro de Bolsas BMV/BIVA",
          "Certificación ISO 27001 Seguridad de la Información",
          "Cumplimiento SOC 2 Tipo II"
        ]
      },
      technology: {
        title: "Fortaleza Tecnológica",
        items: [
          "Arquitectura de Seguridad Zero Trust",
          "Centros de Datos Multi-activos",
          "Arquitectura de Microservicios",
          "Liquidación con Blockchain"
        ]
      },
      contact: {
        title: "Contacto",
        address: "Ciudad de México, Paseo de la Reforma 250",
        email: "institutional@ecim.mx",
        phone: "+52 55 1234 5678",
        website: "www.ecim.mx"
      },
      copyright: "© 2024 ECIM S.A. Todos los derechos reservados | Empresa Fintech Mexicana | Número Regulatorio CNBV: FT-2018-001",
      privacy: "La información recopilada por este cuestionario se utiliza únicamente para evaluaciones de acceso de clientes institucionales, siguiendo estrictamente las regulaciones mexicanas de protección de datos."
    },
    validation: {
        required: "Por favor complete: Número de WhatsApp, Nombre e ID de Broker (todos requeridos).",
        phoneFormat: "Formato de número de WhatsApp incorrecto, por favor solo ingrese números, puede incluir +, longitud 8-15 dígitos.",
        submitError: "Error al enviar, por favor intente nuevamente.",
        submitSuccess: "Envío exitoso, nos pondremos en contacto con usted para iniciar su Plan Cruz de Abundancia 7x."
      }
  },
  en: {
    brand: {
      title: "ECIM S.A.",
      subtitle: "Plan Cruz de Abundancia 7x · Integrated Financial Services",
      location: "🇲🇽 Mexico City, Federal District",
      license: "Registration: ECIM-2018-SA",
      regulatory: "Registered Service",
      exchange: "Personalized Financial Advisory"
    },
    about: {
      title: "About Plan Cruz de Abundancia 7x",
      heading: "Financial Prosperity Program",
      description: "The Plan Cruz de Abundancia 7x is a comprehensive program designed to help you achieve your financial goals through a structured 7-step strategy. We offer personalized advice and continuous support to maximize your success potential.",
      services: {
        execution: { 
          title: "Personalized Advisory", 
          desc: "Individualized support throughout the 7 steps of the plan, tailored to your specific objectives" 
        },
        api: { 
          title: "Structured Strategy", 
          desc: "Proven 7-phase methodology designed to optimize your financial results systematically" 
        },
        compliance: { 
          title: "Professional Follow-up", 
          desc: "Constant monitoring of your progress with personalized adjustments to ensure your goals are met" 
        }
      },
      process: "7x Plan Process",
      steps: [
        "Complete the participation questionnaire to evaluate your profile",
        "Our team analyzes your objectives and designs your personalized plan",
        "Receive your 7-step strategy tailored to your specific needs",
        "Start the program with continuous professional support",
        "Achieve your financial prosperity goals with our dedicated support"
      ]
    },
    form: {
      title: "Plan Cruz de Abundancia 7x",
      subtitle: "Participation Questionnaire",
      features: {
        quick: { value: "48h", label: "Quick Response" },
        response: { value: "Personalized", label: "Personalized Plan" },
        compliance: { value: "Secure", label: "Secure Process" }
      },
      privacy: "🔒 Your information is protected and only used to evaluate your participation in the Plan Cruz de Abundancia 7x.",
      required: "* Required",
      sections: {
        basic: "Personal Information (Required)",
        goals: "Goals and Objectives",
        preferences: "Program Preferences",
        other: "Additional Information"
      },
      fields: {
        whatsapp: { 
          label: "WhatsApp Number", 
          placeholder: "+1 234 567 8900", 
          help: "For efficient coordination and status updates" 
        },
        name: { 
          label: "Full Name", 
          placeholder: "John Smith" 
        },
        brokerId: { 
          label: "Broker ID", 
          placeholder: "Enter your broker ID" 
        },
        country: { 
          label: "Country of Residence", 
          placeholder: "Select your country" 
        },
        city: { 
          label: "City", 
          placeholder: "City of residence" 
        },
        goals: { 
          label: "Financial Goals", 
          placeholder: "Select your main objectives" 
        },
        investmentRange: { 
          label: "Investment Range", 
          placeholder: "Select initial investment range", 
          help: "Helps customize your prosperity plan" 
        },
        riskProfile: { 
          label: "Risk Profile", 
          placeholder: "Select your risk profile" 
        },
        participationFrequency: { 
          label: "Participation Frequency", 
          placeholder: "How often would you like to participate?" 
        },
        preferredTime: { 
          label: "Preferred Schedule", 
          placeholder: "Select your preferred schedule" 
        },
        guidanceType: { 
          label: "Guidance Type", 
          placeholder: "Select desired guidance type" 
        },
        note: { 
          label: "Additional Notes", 
          placeholder: "Specific objectives, questions or comments?" 
        }
      },
      submit: {
        title: "Submit Application for Plan Cruz de Abundancia 7x",
        description: "Our specialized team will review your profile and contact you within 48 hours to start your personalized program.",
        button: "Submit Participation Questionnaire",
        submitting: "Submitting..."
      },
      footer: {
        compliance: "🇲🇽 CNBV Compliance · Data Protection · Annual Audit",
        security: "🔒 Security: Zero-Trust Architecture · AES-256 Encryption · 24/7 Monitoring",
        response: "⚡ Response: 24h SLA · Dedicated Support · Personal Account Management"
      }
    },
    stats: {
      founded: { value: "2024", label: "Program Launch", sub: "Plan Cruz de Abundancia 7x" },
      clients: { value: "500+", label: "Active Members", sub: "Growing Community" },
      success: { value: "95%", label: "Success Rate", sub: "Member Satisfaction" },
      support: { value: "24/7", label: "Support Available", sub: "Global Coverage" }
    },
    footer: {
      regulatory: {
        title: "Regulatory Compliance",
        items: [
          "CNBV Fintech Regulatory Framework",
          "BMV/BIVA Exchange Member",
          "ISO 27001 Information Security Certification",
          "SOC 2 Type II Compliance"
        ]
      },
      technology: {
        title: "Technology Strength",
        items: [
          "Zero Trust Security Architecture",
          "Multi-active Data Centers",
          "Microservices Architecture",
          "Blockchain Settlement"
        ]
      },
      contact: {
        title: "Contact Us",
        address: "Mexico City, Paseo de la Reforma 250",
        email: "institutional@ecim.mx",
        phone: "+52 55 1234 5678",
        website: "www.ecim.mx"
      },
      copyright: "© 2024 ECIM S.A. All rights reserved | Mexican Fintech Company | CNBV Regulatory Number: FT-2018-001",
      privacy: "Information collected by this questionnaire is only used for institutional customer access assessments, strictly following Mexican data protection regulations."
    },
    validation: {
      required: "Please complete: WhatsApp Number, Name and Broker ID (all required).",
      phoneFormat: "Incorrect WhatsApp number format, please only enter numbers, can include +, length 8-15 digits.",
      submitError: "Submission failed, please try again later.",
      submitSuccess: "Submission successful, we will contact you to start your Plan Cruz de Abundancia 7x."
    }
  }
};

// 添加更多内容区域和视觉层次
type FormState = {
  whatsapp: string;
  name: string;
  email: string;
  country: string;
  city: string;
  goals: string[];
  investmentRange: string;
  riskProfile: string;
  participationFrequency: string;
  preferredTime: string;
  guidanceType: string;
  note: string;
};

// 双语选项配置
const getGoalOptions = (lang: Language) => {
  const options = {
    es: [
      "Crecimiento financiero",
      "Seguridad económica", 
      "Libertad de tiempo",
      "Ayudar a otros",
      "Desarrollo personal",
      "Legado familiar"
    ],
    en: [
      "Financial growth",
      "Economic security",
      "Time freedom", 
      "Helping others",
      "Personal development",
      "Family legacy"
    ]
  };
  return options[lang];
};

const getInvestmentRangeOptions = (lang: Language) => {
  const options = {
    es: [
      "$1,000 - $5,000 USD",
      "$5,000 - $10,000 USD", 
      "$10,000 - $25,000 USD",
      "$25,000 - $50,000 USD",
      "Más de $50,000 USD"
    ],
    en: [
      "$1,000 - $5,000 USD",
      "$5,000 - $10,000 USD",
      "$10,000 - $25,000 USD", 
      "$25,000 - $50,000 USD",
      "Over $50,000 USD"
    ]
  };
  return options[lang];
};

const getRiskProfileOptions = (lang: Language) => {
  const options = {
    es: [
      "Conservador",
      "Moderado",
      "Equilibrado",
      "Agresivo",
      "Muy agresivo"
    ],
    en: [
      "Conservative",
      "Moderate", 
      "Balanced",
      "Aggressive",
      "Very Aggressive"
    ]
  };
  return options[lang];
};

const getParticipationFrequencyOptions = (lang: Language) => {
  const options = {
    es: [
      "Una vez por semana",
      "Dos veces por semana",
      "Tres veces por semana",
      "Diariamente",
      "Flexible"
    ],
    en: [
      "Once per week",
      "Twice per week", 
      "Three times per week",
      "Daily",
      "Flexible"
    ]
  };
  return options[lang];
};

const getPreferredTimeOptions = (lang: Language) => {
  const options = {
    es: [
      "Mañanas (8am-12pm)",
      "Tardes (12pm-6pm)",
      "Noches (6pm-10pm)",
      "Fines de semana",
      "Flexible"
    ],
    en: [
      "Mornings (8am-12pm)",
      "Afternoons (12pm-6pm)",
      "Evenings (6pm-10pm)", 
      "Weekends",
      "Flexible"
    ]
  };
  return options[lang];
};

const getGuidanceTypeOptions = (lang: Language) => {
  const options = {
    es: [
      "Guía personalizada uno-a-uno",
      "Grupo pequeño (2-5 personas)",
      "Sesiones grupales grandes",
      "Material autodidacta",
      "Combinación de métodos"
    ],
    en: [
      "Personalized one-on-one guidance",
      "Small group (2-5 people)",
      "Large group sessions", 
      "Self-study materials",
      "Combination of methods"
    ]
  };
  return options[lang];
};

export default function EcimSurveyPage() {
  const [language, setLanguage] = useState<Language>('es');
  const t = translations[language];

  const [form, setForm] = useState<FormState>({
    whatsapp: "",
    name: "",
    email: "", // Keep for compatibility but won't be used
    country: "",
    city: "",
    goals: [],
    investmentRange: "",
    riskProfile: "",
    participationFrequency: "",
    preferredTime: "",
    guidanceType: "",
    note: ""
  });

  // Required fields for the new survey form
  const [requiredFields, setRequiredFields] = useState({
    whatsapp: "",
    name: "",
    brokerId: ""
  });

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<null | { type: "success" | "error"; text: string }>(null);

  const handleChange = (field: keyof FormState, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleRequiredFieldChange = (field: string, value: string) => {
    setRequiredFields(prev => ({ ...prev, [field]: value }));
  };

  const toggleGoal = (value: string) => {
    setForm(prev => {
      const exists = prev.goals.includes(value);
      return {
        ...prev,
        goals: exists ? prev.goals.filter(g => g !== value) : [...prev.goals, value]
      };
    });
  };

  const validate = () => {
    if (!form.whatsapp || !form.name) {
      setMessage({ type: "error", text: t.validation.required });
      return false;
    }
    const phoneRegex = /^\+?\d{8,15}$/;
    if (!phoneRegex.test(form.whatsapp.trim())) {
      setMessage({ type: "error", text: t.validation.phoneFormat });
      return false;
    }
    return true;
  };

  const handleNewFormSubmit = async (formData: any) => {
    setMessage(null);

    // Validate required fields
    if (!requiredFields.whatsapp.trim()) {
      setMessage({ type: "error", text: language === 'es' ? "Por favor ingrese su número de WhatsApp" : "Please enter your WhatsApp number" });
      // Scroll to top of form to show message
      window.scrollTo({ top: 200, behavior: 'smooth' });
      return;
    }
    if (!requiredFields.name.trim()) {
      setMessage({ type: "error", text: language === 'es' ? "Por favor ingrese su nombre completo" : "Please enter your full name" });
      window.scrollTo({ top: 200, behavior: 'smooth' });
      return;
    }
    if (!requiredFields.brokerId.trim()) {
      setMessage({ type: "error", text: language === 'es' ? "Por favor ingrese su ID de broker" : "Please enter your broker ID" });
      window.scrollTo({ top: 200, behavior: 'smooth' });
      return;
    }

    try {
      setSubmitting(true);
      
      // 确保所有必填字段都有值
      const finalSubmissionData = {
        ...formData,
        requiredFields: {
          whatsapp: requiredFields.whatsapp?.trim() || '',
          name: requiredFields.name?.trim() || '',
          brokerId: requiredFields.brokerId?.trim() || ''
        }
      };
      
      console.log('提交数据:', JSON.stringify(finalSubmissionData, null, 2));
      
      const res = await fetch("/api/ecim-survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalSubmissionData)
      });

      console.log('响应状态:', res.status, res.statusText);
      
      if (!res.ok) {
        const errorText = await res.text();
        console.log('错误响应文本:', errorText);
        let errorData;
        try {
          errorData = JSON.parse(errorText);
        } catch {
          errorData = { error: errorText || 'Unknown error' };
        }
        console.log('错误响应:', errorData);
        throw new Error(errorData.error || errorData.message || `HTTP ${res.status}: ${res.statusText}`);
      }

      const result = await res.json();
      console.log('提交成功:', result);

      setMessage({ type: "success", text: language === 'es' ? "¡Envío exitoso! Nos pondremos en contacto con usted dentro de 48 horas." : "Submission successful! We will contact you within 48 hours." });
      
      // Scroll to top to show success message
      window.scrollTo({ top: 200, behavior: 'smooth' });
      
      // Clear form after successful submission
      setTimeout(() => {
        setRequiredFields({ whatsapp: "", name: "", brokerId: "" });
      }, 2000);
      
    } catch (err) {
      console.error('提交错误:', err);
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      
      // 更友好的错误消息
      let userFriendlyMessage;
      if (errorMessage.includes('NetworkError') || errorMessage.includes('Failed to fetch')) {
        userFriendlyMessage = language === 'es' 
          ? 'Error de conexión. Por favor verifique su conexión a internet y intente nuevamente.' 
          : 'Connection error. Please check your internet connection and try again.';
      } else if (errorMessage.includes('400')) {
        userFriendlyMessage = language === 'es' 
          ? 'Datos del formulario inválidos. Por favor verifique toda la información.' 
          : 'Invalid form data. Please verify all information.';
      } else if (errorMessage.includes('500')) {
        userFriendlyMessage = language === 'es' 
          ? 'Error del servidor. Por favor intente nuevamente más tarde.' 
          : 'Server error. Please try again later.';
      } else {
        userFriendlyMessage = language === 'es' 
          ? `Error: ${errorMessage}. Por favor intente nuevamente.` 
          : `Error: ${errorMessage}. Please try again.`;
      }
      
      setMessage({ type: "error", text: userFriendlyMessage });
      // Scroll to top to show error message
      window.scrollTo({ top: 200, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-50">
      {/* 语言切换按钮 */}
      <div className="fixed top-4 right-4 z-50">
        <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-600/50 rounded-xl p-1 flex space-x-1">
          <button
            onClick={() => setLanguage('es')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              language === 'es' 
                ? 'bg-amber-500 text-slate-900 shadow-lg' 
                : 'text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            Español
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              language === 'en'
                ? 'bg-amber-500 text-slate-900 shadow-lg' 
                : 'text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* 主要内容区域 - 只保留中央表单 */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-12 lg:pb-16">
        <div>
          {/* 中央表单区域 */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 lg:p-10">
              {/* 表单标题区域 - 更大更突出 - 这是红框区域 */}
              <div className="mb-8 lg:mb-10 text-center">
                <div className="text-amber-400 text-sm font-semibold tracking-wide uppercase mb-3 lg:mb-4">
                  {t.form.title}
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 lg:mb-6 leading-tight">
                  {language === 'es' ? 'Plan Cruz de Abundancia 7x Encuesta' : 'Plan Cruz de Abundancia 7x Survey'}
                </h2>
                <p className="text-xl lg:text-2xl text-slate-300 leading-relaxed mb-6 lg:mb-8">
                  {language === 'es' 
                    ? "Complete el siguiente cuestionario para ayudarnos a comprender su interés, objetivos y necesidades de servicio para el Plan Cruz de Abundancia 7x. Toda la información se utiliza únicamente para la optimización del proyecto y la evaluación de cumplimiento."
                    : "Please complete the following questionnaire to help us understand your interest, goals and service needs for the Plan Cruz de Abundancia 7x. All information is used only for project optimization and compliance assessment."
                  }
                </p>
                <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 lg:p-6 mb-4 lg:mb-6">
                  <div className="grid sm:grid-cols-3 gap-3 lg:gap-4 text-center">
                    <div>
                      <div className="text-xl lg:text-2xl font-bold text-amber-400">{t.form.features.quick.value}</div>
                      <div className="text-sm text-slate-400">{t.form.features.quick.label}</div>
                    </div>
                    <div>
                      <div className="text-xl lg:text-2xl font-bold text-amber-400">{t.form.features.response.value}</div>
                      <div className="text-sm text-slate-400">{t.form.features.response.label}</div>
                    </div>
                    <div>
                      <div className="text-xl lg:text-2xl font-bold text-amber-400">{t.form.features.compliance.value}</div>
                      <div className="text-sm text-slate-400">{t.form.features.compliance.label}</div>
                    </div>
                  </div>
                </div>
                <p className="text-sm lg:text-base text-slate-400 leading-relaxed">
                  {t.form.privacy}
                </p>
              </div>

              {message && (
                <div
                  className={`mb-6 lg:mb-8 text-base lg:text-lg rounded-xl p-4 border-2 shadow-lg animate-fade-in ${
                    message.type === "success"
                      ? "bg-emerald-900/80 text-emerald-100 border-emerald-500 backdrop-blur-sm"
                      : "bg-rose-900/80 text-rose-100 border-rose-500 backdrop-blur-sm"
                  }`}
                >
                  <div className="flex items-center">
                    {message.type === "success" ? (
                      <svg className="w-6 h-6 mr-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-6 h-6 mr-3 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    <span className="font-medium">{message.text}</span>
                  </div>
                </div>
              )}
              <NewSurveyForm 
                language={language}
                onSubmit={handleNewFormSubmit}
                submitting={submitting}
                requiredFields={requiredFields}
                onRequiredFieldChange={handleRequiredFieldChange}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}