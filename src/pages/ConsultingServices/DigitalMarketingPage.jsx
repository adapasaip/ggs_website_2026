import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

const DigitalMarketingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link to="/consulting-services" className="text-black hover:text-cyan-600 transition-colors">
              Consulting Services
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">Digital Marketing</span>
          </div>
        </div>
      </div>
      
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Digital Marketing
            </h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Content Management System (CMS)</h2>
              <p>
                A Content Management System, or CMS, allows you to update your website through any browser. Add a page, upload a photo, update your event calendar, embed a video from your YouTube channel, even update the Navigation…you get the picture.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Digital Marketing Services</h2>
              <p>
                Our comprehensive digital marketing services are designed to enhance your online visibility, drive qualified traffic, and maximize your digital marketing ROI:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Search Engine Optimization (SEO):</strong> Strategic SEO optimization to improve organic visibility, keyword rankings, and drive qualified traffic to your digital properties</li>
                <li><strong>Search Engine Marketing (SEM):</strong> Data-driven SEM campaigns with Google Ads, Bing, and other platforms to maximize ROI and achieve your conversion targets</li>
                <li><strong>Content Management Solutions:</strong> Strategic content creation, management, and distribution across multiple channels to establish thought leadership and engage your audience</li>
                <li><strong>Social Media Marketing:</strong> Comprehensive social media strategies, content creation, community management, and paid social campaigns to build brand awareness</li>
                <li><strong>Analytics & Reporting:</strong> Advanced analytics, dashboards, and reporting to track campaign performance, optimize budgets, and demonstrate marketing ROI</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Search Engine Optimization & Marketing (SEO & SEM)</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6">Industry Market Research</h3>
              <p>
                Online Market Industry Research and corresponding document – determining "competition," site legitimacy landscape, looking into what your competitors online generally do well (community building, good usability, consistent online presence, etc.), determining your website's advantages and disadvantages within the online space. This document will also consider your target markets online and help isolate your online marketing campaign objectives.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Key Phrase Research</h3>
              <p>
                Determining the most searched and best long-term keyword strategy. This will determine what your customers are searching for and what phrases companies like yours are using on their sites. By determining this we can focus on phrases that not only bring in qualified traffic but also are often overlooked by the competition. This research is the base for all other search-engine-marketing efforts.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Competitor Research</h3>
              <p>
                In-depth Competitor Research and corresponding document – analyzing your competitor's Design, Content, and Links for organic optimization viability, usability, and other online marketing savvy. This data will tell you your competitor's strengths and weaknesses. Solution will take a closer, more in-depth look at what certain competitors are doing in the social media space.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Complete Site Audit</h3>
              <p>
                A thorough SEO analysis of your existing site, including a detailed break-down of what is going right and wrong on your website from an SEO standpoint. This document can be used as a basis for your overall organic optimization services and general web marketing plan. The site audit includes: Key phrase Research, Web Site Design & Content Analysis, Link Analysis, Search Engine Strategy Recommendations, and Summary.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Link Bait Strategy</h3>
              <p>
                Link popularity is an essential part of organic optimization services. Incoming only links cannot be bought or bargained for effectively any longer. Websites must create content worth linking to and then promote that content to encourage linking. We can help brainstorm and create a link bait campaign that will establish your website as an industry leader and generate the incoming links needed to do well in organic search listings.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">SEO & SEM Optimization Techniques</h2>
              <p>
                Our innovative demand management solutions allow you to offer enhanced customer satisfaction by emphasizing on major focus areas:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>On-site optimization of metadata, installation of analytics and web tools</li>
                <li>Press releases distributed to relevant sources</li>
                <li>Microsites and link building for those microsites</li>
                <li>Directory submissions</li>
                <li>Social claiming of 50+ social media sites (YouTube, Facebook, etc.)</li>
                <li>Social signals using those claimed sites to generate interest/presence for the client</li>
                <li>Niche blog posts</li>
                <li>Video content and optimization</li>
                <li>Article submissions</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Gagellan Campaign Goals</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6">SEO Goals</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Getting top SERP {1-5} for most keywords</li>
                <li>Mixing the low hanging and high competition/generic keywords in a way that increases landing page weight</li>
                <li>Increasing the visits from organic keywords and listing</li>
                <li>Creating the page rank</li>
                <li>Increasing the link popularity</li>
                <li>Implementing the Silo structure so that internal linking value increases</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">SEM Goals</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Generate visitors with conversions</li>
                <li>Refining and selecting all the high conversion keywords that has low search volume</li>
                <li>Testing the keywords vis-à-vis landing page so as to increase the CTR and reduce the campaign cost</li>
                <li>Removing the non performing keywords from the list</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">SEM Best Practices Checklist</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Setting the Adwords as well as search marketing account</li>
                <li>Creating the Ad Groups</li>
                <li>Selecting the landing page for campaign</li>
                <li>Ad Copy generation and testing</li>
                <li>A/B Testing</li>
                <li>Landing page optimization</li>
                <li>Quality score measurement</li>
                <li>Installing the tracing code for conversion</li>
                <li>Setting up the Goal funnel</li>
                <li>Competitor research and figuring the killing ads</li>
                <li>Adding engaging features over the landing page to increase conversion rate</li>
                <li>Campaign analysis</li>
                <li>Daily ROI reporting</li>
                <li>Removing non performing keywords</li>
                <li>Increase the geo targeting</li>
                <li>Day parting as applicable to reduce the cost</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">SEO Best Practices Checklist</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Strategic keyword selection</li>
                <li>Keyword grouping</li>
                <li>Landing page selection</li>
                <li>Creating the Google Webmaster log</li>
                <li>Creation and submission of XML sitemap</li>
                <li>Fixing broken links and canonicalization</li>
                <li>Validating website forms</li>
                <li>Search engine friendly URL rewriting</li>
                <li>Setting up the Google Analytics log</li>
                <li>Creation of the Blog</li>
                <li>Creating keyword rich page titles</li>
                <li>Creating unique descriptions</li>
                <li>HTML/CSS validation</li>
                <li>Anchor text links optimization</li>
                <li>Image validation and optimization</li>
                <li>Link building and article syndication</li>
                <li>Press release submissions</li>
                <li>Blog optimization</li>
                <li>Forum marketing</li>
                <li>Yahoo and Wiki answers optimization</li>
                <li>Facebook and Twitter marketing</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Social Media Marketing</h2>
              <p>
                We help to create and manage comprehensive social media strategies that leverage platforms like Facebook, Twitter, LinkedIn, Instagram, YouTube, and other social channels to build brand awareness, engage customers, create community, and drive conversions. Our social media services include:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Social media strategy development and planning</li>
                <li>Social media content creation and calendar management</li>
                <li>Community management and engagement</li>
                <li>Social media advertising and paid campaigns</li>
                <li>Social media analytics and reporting</li>
                <li>Influencer identification and partnership</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Reporting & Analytics</h2>
              <p>
                Measure your traffic and understand how much traffic your site is getting, where your visitors are coming from, and what their behaviour is once they get there. For most organizations, Google Analytics is the way to go. It's free and insanely powerful. We help you set up and interpret Google Analytics data for actionable insights.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Keyword rankings tracking</li>
                <li>Website traffic analysis and reports</li>
                <li>Conversion tracking and optimization</li>
                <li>SEO & SEM reporting dashboards</li>
                <li>Social media analytics and engagement metrics</li>
                <li>Monthly performance reports with recommendations</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Key Benefits</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Increased organic visibility and top SERP rankings</li>
                <li>Higher quality traffic from targeted keywords</li>
                <li>Improved conversion rates through optimized landing pages</li>
                <li>Better ROI on digital marketing spend</li>
                <li>Enhanced brand awareness and credibility</li>
                <li>Competitive advantage through comprehensive digital presence</li>
                <li>Data-driven optimization and continuous improvement</li>
                <li>Integrated approach across all digital channels</li>
              </ul>

              <p className="text-sm text-gray-600 mt-8">
                <strong>Note:</strong> SEO & SEM reporting dashboard reports delivered by the 12th day of the month or first business day after the 12th if it lands on the weekend.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DigitalMarketingPage;

