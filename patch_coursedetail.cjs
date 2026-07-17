const fs = require('fs');
let code = fs.readFileSync('src/pages/CourseDetail.tsx', 'utf8');

const targetContent = `
              <div className="flex flex-wrap justify-start gap-3 mb-6">
                <span className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                  <Clock size={18} /> {course.duration}
                </span>
                <span className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                  <IndianRupee size={18} /> {course.fees}
                  {course.semesterFee && (
                    <span className="text-xs ml-1 opacity-90">(₹{course.semesterFee}/semester)</span>
                  )}
                  {!course.semesterFee && course.emi && (
                    <span className="text-xs ml-1 opacity-90">(Zero Cost EMI starts at ₹{course.emi}/month)</span>
                  )}
                </span>
                <span className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                  <Award size={18} /> UGC Entitled
                </span>
              </div>
`;

const replaceContent = `
              <div className="flex flex-wrap justify-start gap-3 mb-6">
                <span className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                  <Clock size={18} /> {course.duration}
                </span>
                {course.emi ? (
                  <span className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                    <IndianRupee size={18} /> EMI starts at ₹{course.emi}/month
                  </span>
                ) : (
                  <span 
                    onClick={() => handleApplyClick('fee_details')}
                    className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2 cursor-pointer hover:bg-white/30 transition-colors"
                  >
                    <IndianRupee size={18} /> Get complete fee details
                  </span>
                )}
                <span className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                  <Award size={18} /> UGC Entitled
                </span>
              </div>
`;

code = code.replace(targetContent.trim(), replaceContent.trim());
fs.writeFileSync('src/pages/CourseDetail.tsx', code);
