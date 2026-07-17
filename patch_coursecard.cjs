const fs = require('fs');
let code = fs.readFileSync('src/components/CourseCard.tsx', 'utf8');

const targetContent = `
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-[#333333] text-sm font-medium">
              <IndianRupee size={16} className="text-[#F26522]" />
              <span>{course.fees}</span>
            </div>
            {course.semesterFee ? (
              <div className="text-xs text-[#666666] mt-0.5 ml-6">
                ₹{course.semesterFee}/semester
              </div>
            ) : course.emi ? (
              <div className="text-xs text-[#666666] mt-0.5 ml-6">
                EMI starts at ₹{course.emi}/month
              </div>
            ) : null}
          </div>
`;

const replaceContent = `
          <div className="flex flex-col justify-center">
            {course.emi ? (
              <div className="flex items-center gap-2 text-[#333333] text-sm font-medium">
                <IndianRupee size={16} className="text-[#F26522]" />
                <span>EMI from ₹{course.emi}/month</span>
              </div>
            ) : (
              <div 
                onClick={handleApplyClick}
                className="flex items-center gap-2 text-[#F26522] hover:text-[#D4551A] text-sm font-medium cursor-pointer"
              >
                <IndianRupee size={16} />
                <span className="underline">Get complete fee details</span>
              </div>
            )}
          </div>
`;

code = code.replace(targetContent.trim(), replaceContent.trim());
fs.writeFileSync('src/components/CourseCard.tsx', code);
