const fs = require('fs');
let code = fs.readFileSync('src/components/LeadFormModal.tsx', 'utf8');

// replace useState for step
code = code.replace(
  "const [isSubmitting, setIsSubmitting] = useState(false);",
  "const [isSubmitting, setIsSubmitting] = useState(false);\n  const [step, setStep] = useState(1);"
);

// reset step on open
code = code.replace(
  "setSelectedCourseId('');",
  "setSelectedCourseId('');\n      setStep(1);"
);

// handleNextStep logic
const nextStepLogic = `
  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) {
      showToast("Please fill all required fields", "error");
      return;
    }
    setStep(2);
  };
`;
code = code.replace("const handleSubmit = async (e: React.FormEvent) => {", nextStepLogic + "\n  const handleSubmit = async (e: React.FormEvent) => {");

// Form rendering replacement
const formStart = '<form onSubmit={handleSubmit} className="space-y-4">';
const formEnd = '</form>';

const newForm = `
              <form onSubmit={step === 1 ? handleNextStep : handleSubmit} className="space-y-4">
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-sm font-medium text-[#333333] mb-1">Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={fullName}
                        onChange={e => setFullName(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                        placeholder="First & Last Name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-[#333333] mb-1">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                        placeholder="name@example.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-[#333333] mb-1">Phone Number *</label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                          +91
                        </span>
                        <input 
                          type="tel" 
                          required
                          pattern="[0-9]{10}"
                          value={phone}
                          onChange={e => setPhone(e.target.value.replace(/\\D/g, '').slice(0, 10))}
                          className="flex-1 border border-gray-300 rounded-r-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                          placeholder="9876543210"
                        />
                      </div>
                    </div>
                    
                    <button 
                      type="submit" 
                      className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white font-semibold py-3 rounded-lg transition-colors mt-4"
                    >
                      Next Step →
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-4"
                  >
                    {isHomepageHero && (
                      <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Select Course *</label>
                        <select 
                          required
                          value={selectedCourseId}
                          onChange={(e) => {
                            setSelectedCourseId(e.target.value);
                            setSpecialization('');
                          }}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                        >
                          <option value="">Select a course</option>
                          {COURSES.map(c => (
                            <option key={c.id} value={c.id}>{c.degree} ({c.universityCode})</option>
                          ))}
                        </select>
                      </div>
                    )}
                    
                    <div>
                      <label className="block text-sm font-medium text-[#333333] mb-1">Work Experience *</label>
                      <select 
                        required
                        value={workExperience}
                        onChange={e => setWorkExperience(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                      >
                        <option value="">Select experience</option>
                        <option value="Fresher (0 years)">Fresher (0 years)</option>
                        <option value="Less than 1 year">Less than 1 year</option>
                        <option value="1–2 years">1–2 years</option>
                        <option value="2–5 years">2–5 years</option>
                        <option value="5–10 years">5–10 years</option>
                        <option value="10+ years">10+ years</option>
                      </select>
                    </div>

                    {showSpecialization && (
                      <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Specialization *</label>
                        <select 
                          required
                          value={specialization}
                          onChange={e => setSpecialization(e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                        >
                          <option value="">Select specialization</option>
                          {specializations.map(spec => (
                            <option key={spec} value={spec}>{spec}</option>
                          ))}
                        </select>
                      </div>
                    )}
                    
                    <div className="flex gap-3 pt-2">
                      <button 
                        type="button" 
                        onClick={() => setStep(1)}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
                      >
                        ← Back
                      </button>
                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="flex-[2] bg-[#F26522] hover:bg-[#D4551A] text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-70"
                      >
                        {isSubmitting ? 'Submitting...' : 'Get Free Counselling'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>
`;

const startIndex = code.indexOf(formStart);
const endIndex = code.lastIndexOf(formEnd) + formEnd.length;
code = code.substring(0, startIndex) + newForm + code.substring(endIndex);

fs.writeFileSync('src/components/LeadFormModal.tsx', code);
