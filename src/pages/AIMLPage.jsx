import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Cpu, Eye, Zap, TrendingUp, Database, Home, ChevronRight } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const AIMLPage = () => {
  const services = [
    { icon: Brain, title: 'Machine Learning Models', category: 'AI Development', description: 'Custom ML models for classification, regression, and prediction tasks' },
    { icon: Eye, title: 'Computer Vision', category: 'Vision AI', description: 'Image recognition, object detection, and visual analytics solutions' },
    { icon: Cpu, title: 'Natural Language Processing', category: 'NLP', description: 'Text analysis, sentiment analysis, and language understanding' },
    { icon: Zap, title: 'AI Automation', category: 'Automation', description: 'Intelligent process automation powered by AI and ML' },
    { icon: TrendingUp, title: 'Predictive Analytics', category: 'Analytics', description: 'Forecasting and predictive modeling for business insights' },
    { icon: Database, title: 'AI Strategy', category: 'Consulting', description: 'AI strategy development and implementation roadmap' }
  ];

  const useCases = [
    { title: 'Fraud Detection', description: 'Detect fraudulent transactions in real-time using ML algorithms', icon: '🔍' },
    { title: 'Customer Analytics', description: 'Understand customer behavior and predict churn with AI models', icon: '👥' },
    { title: 'Predictive Maintenance', description: 'Predict equipment failures before they happen', icon: '🔧' },
    { title: 'Recommendation Engine', description: 'Build personalized recommendations for users', icon: '⭐' },
    { title: 'Document Processing', description: 'Automate document classification and extraction', icon: '📄' },
    { title: 'Sentiment Analysis', description: 'Analyze customer sentiment from feedback and reviews', icon: '💬' }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link to="/services" className="text-black hover:text-cyan-600 transition-colors">
              Services
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">AI & Machine Learning</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800">
        <ConsultingBannerBackground />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 font-heading">
            AI & Machine Learning
          </h1>
          <p className="text-xl text-cyan-50 max-w-3xl mx-auto">
            Harness the power of AI and machine learning to drive innovation and competitive advantage
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our AI & ML Services</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Comprehensive AI and machine learning solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border-2 border-cyan-200"
                >
                  <div className="p-8 border-b-2 border-cyan-200">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="bg-gradient-to-br from-gray-600 to-cyan-700 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-heading font-bold text-black">{service.title}</h3>
                        <p className="text-cyan-600 font-semibold text-sm">{service.category}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-black/80">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">AI Use Cases</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Real-world applications of AI and ML across industries
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCases.map((useCase, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all">
                <div className="text-5xl mb-4">{useCase.icon}</div>
                <h3 className="text-xl font-heading font-bold text-black mb-3">{useCase.title}</h3>
                <p className="text-black/80">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Technology Stack</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Industry-leading frameworks and tools for AI development
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { category: 'ML Frameworks', tools: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Keras'] },
              { category: 'NLP Tools', tools: ['NLTK', 'SpaCy', 'BERT', 'GPT Models'] },
              { category: 'Data Processing', tools: ['Apache Spark', 'Pandas', 'NumPy', 'SciPy'] },
              { category: 'Deployment', tools: ['TensorFlow Serving', 'MLflow', 'Docker', 'Kubernetes'] }
            ].map((stack, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all">
                <h3 className="text-xl font-heading font-bold text-black mb-4">{stack.category}</h3>
                <div className="space-y-2">
                  {stack.tools.map((tool, tIdx) => (
                    <div key={tIdx} className="flex items-center gap-2 text-black/80">
                      <div className="w-2 h-2 bg-cyan-600 rounded-full"></div>
                      {tool}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default AIMLPage;







