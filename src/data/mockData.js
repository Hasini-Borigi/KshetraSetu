export const diseaseDatabase = {
  tomato: {
    disease: 'Early Blight',
    diseaseTe: 'ఎర్లీ బ్లైట్',
    confidence: 87,
    symptoms: [
      'Dark brown spots with concentric rings on lower leaves',
      'Yellowing around leaf spots',
      'Premature leaf drop in severe cases',
    ],
    symptomsTe: [
      'దిగువ ఆకులపై konsentrik rings తో ఛైన-brown spots',
      'ఆకు spots చుట్టూ పసుపు రంగు',
      'తీవ్రమైన సందర్భాలలో ఆకులు ముందే రాలడం',
    ],
    causes: [
      'Fungal infection (Alternaria solani)',
      'High humidity and warm temperatures',
      'Poor air circulation in the field',
    ],
    causesTe: [
      'ఫంగల్ ఇన్ఫెక్షన్ (Alternaria solani)',
      'అధిక తేమ మరియు వెచ్చని ఉష్ణోగ్రత',
      'పొలంలో గాలి circulation బాగా లేకపోవడం',
    ],
    treatment: [
      'Remove and destroy infected leaves immediately',
      'Apply copper-based fungicide spray every 7–10 days',
      'Improve spacing between plants for better airflow',
    ],
    treatmentTe: [
      'ఇన్ఫెక్ట్ అయిన ఆకులను వెంటనే తొలగించి నాశనం చేయండి',
      'ప్రతి 7–10 రోజులకు copper-based fungicide spray చేయండి',
      'మెరుగైన airflow కోసం మొక్కల మధ్య spacing పెంచండి',
    ],
    prevention: [
      'Use disease-resistant tomato varieties',
      'Avoid overhead irrigation',
      'Rotate crops every season',
      'Apply mulch to prevent soil splash',
    ],
    preventionTe: [
      'వ్యాధి-నిరోధక tomato varieties ఉపయోగించండి',
      'overhead irrigation నుండి దూరంగా ఉండండి',
      'ప్రతి season crop rotation చేయండి',
      'soil splash నిరోధించడానికి mulch apply చేయండి',
    ],
    severity: 'moderate',
    actionNow: [
      'Inspect all tomato plants in the field today',
      'Remove affected lower leaves and burn them',
      'Schedule fungicide spray for tomorrow morning',
      'Reduce irrigation frequency for 3 days',
    ],
    actionNowTe: [
      'ఈ రోజు పొలంలోని అన్ని tomato మొక్కలను పరిశీలించండి',
      'ప్రభావిత దిగువ ఆకులను తొలగించి కాల్చండి',
      'రేపు ఉదయం fungicide spray schedule చేయండి',
      '3 రోజుల పాటు irrigation frequency తగ్గించండి',
    ],
  },
  rice: {
    disease: 'Bacterial Leaf Blight',
    diseaseTe: 'బ్యాక్టీరియల్ లీఫ్ బ్లైట్',
    confidence: 82,
    symptoms: [
      'Water-soaked lesions on leaf edges',
      'Yellow to white streaks along veins',
      'Wilting of seedlings in nursery',
    ],
    symptomsTe: [
      'ఆకు అంచులపై water-soaked lesions',
      'veins along yellow to white streaks',
      'nursery లో seedlings wilting',
    ],
    causes: [
      'Bacterial infection (Xanthomonas oryzae)',
      'Contaminated irrigation water',
      'High nitrogen fertilizer usage',
    ],
    causesTe: [
      'బ్యాక్టీరియల్ ఇన్ఫెక్షన్ (Xanthomonas oryzae)',
      'కలుషిత irrigation water',
      'అధిక nitrogen fertilizer usage',
    ],
    treatment: [
      'Drain excess water from the field',
      'Apply streptocycline spray (200 ppm)',
      'Remove severely infected plants',
    ],
    treatmentTe: [
      'పొలం నుండి excess water drain చేయండి',
      'streptocycline spray (200 ppm) apply చేయండి',
      'తీవ్రమైన infected plants తొలగించండి',
    ],
    prevention: [
      'Use certified disease-free seeds',
      'Balanced fertilizer application',
      'Maintain proper water level (2–5 cm)',
    ],
    preventionTe: [
      'certified disease-free seeds ఉపయోగించండి',
      'balanced fertilizer application',
      'proper water level (2–5 cm) maintain చేయండి',
    ],
    severity: 'high',
    actionNow: [
      'Check water level in all paddies immediately',
      'Apply bacterial control spray within 24 hours',
      'Avoid applying nitrogen fertilizer this week',
      'Monitor neighboring fields for spread',
    ],
    actionNowTe: [
      'అన్ని paddies లో water level వెంటనే check చేయండి',
      '24 గంటలలో bacterial control spray apply చేయండి',
      'ఈ వారం nitrogen fertilizer apply చేయకండి',
      'spread కోసం neighboring fields monitor చేయండి',
    ],
  },
  cotton: {
    disease: 'Cotton Leaf Curl Virus',
    diseaseTe: 'కాటన్ లీఫ్ కర్ల్ వైరస్',
    confidence: 79,
    symptoms: [
      'Upward curling of leaf margins',
      'Thickening and darkening of veins',
      'Stunted plant growth',
      'Reduced boll formation',
    ],
    symptomsTe: [
      'ఆకు margins upward curling',
      'veins thickening మరియు darkening',
      'plant growth stunted',
      'boll formation తగ్గింది',
    ],
    causes: [
      'Viral infection transmitted by whiteflies',
      'Weedy host plants nearby',
      'Late sowing increases risk',
    ],
    causesTe: [
      'whiteflies ద్వారా transmission viral infection',
      'సమీపంలో weedy host plants',
      'late sowing risk పెంచుతుంది',
    ],
    treatment: [
      'Control whitefly population with neem-based spray',
      'Remove and destroy infected plants',
      'Use yellow sticky traps in the field',
    ],
    treatmentTe: [
      'neem-based spray తో whitefly population control',
      'infected plants తొలగించి నాశనం చేయండి',
      'పొలంలో yellow sticky traps ఉపయోగించండి',
    ],
    prevention: [
      'Plant resistant cotton varieties',
      'Early sowing to avoid peak whitefly season',
      'Regular field sanitation',
    ],
    preventionTe: [
      'resistant cotton varieties plant చేయండి',
      'peak whitefly season avoid చేయ early sowing',
      'regular field sanitation',
    ],
    severity: 'high',
    actionNow: [
      'Install yellow sticky traps today',
      'Spray neem oil solution in the evening',
      'Remove visibly infected plants from the field',
      'Contact local agriculture officer for resistant variety seeds',
    ],
    actionNowTe: [
      'ఈ రోజు yellow sticky traps install చేయండి',
      'సాయంత్రం neem oil solution spray చేయండి',
      'visible infected plants పొలం నుండి తొలగించండి',
      'resistant variety seeds కోసం local agriculture officer contact చేయండి',
    ],
  },
  chilli: {
    disease: 'Anthracnose',
    diseaseTe: 'ఆంథ్రక్నోజ్',
    confidence: 84,
    symptoms: [
      'Sunken circular spots on fruits and leaves',
      'Dark brown to black lesions',
      'Fruit rot in humid conditions',
    ],
    symptomsTe: [
      'fruits మరియు leaves పై sunken circular spots',
      'dark brown to black lesions',
      'humid conditions లో fruit rot',
    ],
    causes: [
      'Fungal infection (Colletotrichum species)',
      'Prolonged leaf wetness',
      'Infected seeds or plant debris',
    ],
    causesTe: [
      'ఫంగల్ ఇన్ఫెక్షన్ (Colletotrichum species)',
      'prolonged leaf wetness',
      'infected seeds లేదా plant debris',
    ],
    treatment: [
      'Apply Mancozeb or Carbendazim fungicide',
      'Remove infected fruits and leaves',
      'Improve field drainage',
    ],
    treatmentTe: [
      'Mancozeb లేదా Carbendazim fungicide apply చేయండి',
      'infected fruits మరియు leaves తొలగించండి',
      'field drainage improve చేయండి',
    ],
    prevention: [
      'Use treated seeds',
      'Avoid working in wet fields',
      'Ensure proper plant spacing',
    ],
    preventionTe: [
      'treated seeds ఉపయోగించండి',
      'wet fields లో work చేయకండి',
      'proper plant spacing ensure చేయండి',
    ],
    severity: 'moderate',
    actionNow: [
      'Collect and destroy all infected fruits',
      'Apply recommended fungicide before next rainfall',
      'Improve drainage in low-lying areas of the field',
    ],
    actionNowTe: [
      'అన్ని infected fruits collect చేసి destroy చేయండి',
      'తదుపరి rainfall ముందు recommended fungicide apply చేయండి',
      'field low-lying areas లో drainage improve చేయండి',
    ],
  },
  maize: {
    disease: 'Gray Leaf Spot',
    diseaseTe: 'గ్రే లీఫ్ స్పాట్',
    confidence: 76,
    symptoms: [
      'Rectangular gray-green lesions on leaves',
      'Lesions run parallel to leaf veins',
      'Lower leaves affected first',
    ],
    symptomsTe: [
      'leaves పై rectangular gray-green lesions',
      'lesions leaf veins parallel run',
      'lower leaves ముందు affected',
    ],
    causes: [
      'Fungal pathogen (Cercospora zeae-maydis)',
      'Continuous maize cultivation',
      'Moderate temperatures with high humidity',
    ],
    causesTe: [
      'ఫంగal pathogen (Cercospora zeae-maydis)',
      'continuous maize cultivation',
      'high humidity moderate temperatures',
    ],
    treatment: [
      'Apply strobilurin fungicide at early stage',
      'Remove crop residue after harvest',
      'Use foliar fungicide spray program',
    ],
    treatmentTe: [
      'early stage strobilurin fungicide apply చేయండి',
      'harvest తర్వాత crop residue remove చేయండి',
      'foliar fungicide spray program ఉపయోగించండి',
    ],
    prevention: [
      'Rotate with legume crops',
      'Choose resistant hybrids',
      'Avoid dense planting',
    ],
    preventionTe: [
      'legume crops తో rotate చేయండి',
      'resistant hybrids choose చేయండి',
      'dense planting avoid చేయండి',
    ],
    severity: 'moderate',
    actionNow: [
      'Scout the field for lesion spread on upper leaves',
      'Plan fungicide application within 48 hours',
      'Note affected areas for next season crop rotation',
    ],
    actionNowTe: [
      'upper leaves lesion spread కోసం field scout చేయండి',
      '48 గంటలలో fungicide application plan చేయండి',
      'next season crop rotation కోసం affected areas note చేయండి',
    ],
  },
  wheat: {
    disease: 'Rust (Leaf Rust)',
    diseaseTe: 'రస్ట్ (లీఫ్ రస్ట్)',
    confidence: 91,
    symptoms: [
      'Small orange-brown pustules on leaves',
      'Yellow halos around pustules',
      'Reduced grain fill and yield loss',
    ],
    symptomsTe: [
      'leaves పై small orange-brown pustules',
      'pustules చుట్టూ yellow halos',
      'grain fill తగ్గింది yield loss',
    ],
    causes: [
      'Fungal infection (Puccinia triticina)',
      'Cool, moist weather conditions',
      'Volunteer wheat plants as hosts',
    ],
    causesTe: [
      'ఫంగal infection (Puccinia triticina)',
      'cool, moist weather conditions',
      'volunteer wheat plants hosts',
    ],
    treatment: [
      'Apply propiconazole-based fungicide',
      'Timely spray at flag leaf stage',
      'Remove volunteer wheat plants',
    ],
    treatmentTe: [
      'propiconazole-based fungicide apply చేయండి',
      'flag leaf stage timely spray',
      'volunteer wheat plants remove చేయండి',
    ],
    prevention: [
      'Plant rust-resistant wheat varieties',
      'Timely sowing to avoid favorable conditions',
      'Monitor weather for rust-friendly periods',
    ],
    preventionTe: [
      'rust-resistant wheat varieties plant చేయండి',
      'favorable conditions avoid timely sowing',
      'rust-friendly periods weather monitor చేయండి',
    ],
    severity: 'high',
    actionNow: [
      'Apply fungicide immediately — rust spreads fast',
      'Mark heavily infected patches for early harvest',
      'Avoid irrigation that keeps leaves wet overnight',
    ],
    actionNowTe: [
      'వెంటనే fungicide apply చేయండి — rust fast spread',
      'early harvest heavily infected patches mark చేయండి',
      'leaves overnight wet keep irrigation avoid చేయండి',
    ],
  },
};

export const mockWeatherData = {
  defaultLocation: 'Hyderabad, Telangana',
  current: {
    temp: 32,
    humidity: 68,
    rainProbability: 45,
    windSpeed: 14,
    condition: 'Partly Cloudy',
    conditionTe: 'పాక్షికంగా మేఘావృతం',
    icon: 'partly-cloudy',
  },
  forecast: [
    { day: 'Mon', dayTe: 'సోమ', high: 33, low: 24, rain: 20, condition: 'Sunny', conditionTe: 'ఎండ' },
    { day: 'Tue', dayTe: 'మంగళ', high: 31, low: 23, rain: 60, condition: 'Rainy', conditionTe: 'వర్షం' },
    { day: 'Wed', dayTe: 'బుధ', high: 29, low: 22, rain: 80, condition: 'Heavy Rain', conditionTe: 'భారీ వర్షం' },
    { day: 'Thu', dayTe: 'గురు', high: 30, low: 23, rain: 40, condition: 'Cloudy', conditionTe: 'మేఘావృతం' },
    { day: 'Fri', dayTe: 'శుక్ర', high: 32, low: 24, rain: 15, condition: 'Sunny', conditionTe: 'ఎండ' },
  ],
};

export const farmerAlerts = {
  en: [
    {
      id: 1,
      type: 'rain',
      title: 'Heavy Rain Warning',
      message: 'Heavy rainfall expected on Wednesday. Avoid spraying pesticides before rain.',
      severity: 'warning',
    },
    {
      id: 2,
      type: 'disease',
      title: 'Disease Risk Alert',
      message: 'High humidity levels increase fungal disease risk. Monitor crops daily.',
      severity: 'danger',
    },
    {
      id: 3,
      type: 'irrigation',
      title: 'Irrigation Recommendation',
      message: 'Reduce irrigation today. Soil moisture is adequate for most crops.',
      severity: 'info',
    },
    {
      id: 4,
      type: 'pest',
      title: 'Pest Warning',
      message: 'Whitefly activity reported in nearby fields. Check underside of leaves.',
      severity: 'warning',
    },
  ],
  te: [
    {
      id: 1,
      type: 'rain',
      title: 'భారీ వర్ష హెచ్చరిక',
      message: 'బుధవారం భారీ వర్షం expected. వర్షం ముందు pesticides spray avoid చేయండి.',
      severity: 'warning',
    },
    {
      id: 2,
      type: 'disease',
      title: 'వ్యాధి ప్రమాద హెచ్చరిక',
      message: 'అధిక humidity fungal disease risk పెంచుతుంది. పంటలను daily monitor చేయండి.',
      severity: 'danger',
    },
    {
      id: 3,
      type: 'irrigation',
      title: 'నీటిపారుదల సిఫార్సు',
      message: 'ఈ రోజు irrigation తగ్గించండి. soil moisture చాలా పంటలకు adequate.',
      severity: 'info',
    },
    {
      id: 4,
      type: 'pest',
      title: 'పురుగు హెచ్చరిక',
      message: 'సమీప పొలాలలో whitefly activity reported. leaves underside check చేయండి.',
      severity: 'warning',
    },
  ],
};

export function generateAdvisory(analysisResult, weather, lang) {
  const tips = [];

  if (!analysisResult) {
    return lang === 'te'
      ? ['పంట చిత్రాన్ని అప్‌లోడ్ చేసి వ్యక్తిగత సలహా పొందండి.']
      : ['Upload and analyze a crop image to receive personalized advisory.'];
  }

  if (weather?.current?.rainProbability > 40) {
    tips.push(
      lang === 'te'
        ? 'వర్షం ముందు spraying avoid చేయండి — చికిత్స spray 48 గంటల వర్షం తర్వాత schedule చేయండి.'
        : 'Avoid spraying before rainfall — schedule treatment spray 48 hours after rain.'
    );
  }

  if (weather?.current?.humidity > 65) {
    tips.push(
      lang === 'te'
        ? 'అధిక humidity fungal spread పెంచుతుంది. field drainage improve చేయండి మరియు affected leaves monitor చేయండి.'
        : 'High humidity increases fungal spread. Improve field drainage and monitor affected leaves.'
    );
  }

  tips.push(
    lang === 'te'
      ? 'recommended treatment plan follow చేయండి మరియు neighboring plants daily inspect చేయండి.'
      : 'Follow the recommended treatment plan and inspect neighboring plants daily.'
  );

  if (analysisResult.severity === 'high' || analysisResult.severity === 'critical') {
    tips.push(
      lang === 'te'
        ? 'తీవ్రమైన వ్యాధి detected — 24 గంటలలో local agriculture officer contact చేయండి.'
        : 'Severe disease detected — contact your local agriculture officer within 24 hours.'
    );
  }

  tips.push(
    lang === 'te'
      ? 'ఆరోగ్యకరమైన మొక్కలు వేరు చేసి, infected plant material నాశనం చేయండి.'
      : 'Isolate healthy plants and destroy infected plant material to prevent spread.'
  );

  return tips;
}

export function getAnalysisResult(crop, lang) {
  const data = diseaseDatabase[crop];
  if (!data) return null;

  const isTe = lang === 'te';

  return {
    crop,
    disease: isTe ? data.diseaseTe : data.disease,
    confidence: data.confidence,
    symptoms: isTe ? data.symptomsTe : data.symptoms,
    causes: isTe ? data.causesTe : data.causes,
    treatment: isTe ? data.treatmentTe : data.treatment,
    prevention: isTe ? data.preventionTe : data.prevention,
    severity: data.severity,
    actionNow: isTe ? data.actionNowTe : data.actionNow,
  };
}
