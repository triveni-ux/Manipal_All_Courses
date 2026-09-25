import { captureLead, LeadPayload } from '../services/leadService';

export interface LeadFormData {
  fullName: string;
  email: string;
  phone: string;
  workExperience: string;
  specialization: string;
}

export interface FormContext {
  course_name?: string;
  course_degree?: string;
  university?: string;
  university_code?: string;
  form_trigger: string;
  page_url: string;
  title?: string;
  subtitle?: string;
  submitButtonText?: string;
}

export async function submitLeadForm(formData: LeadFormData, context: FormContext): Promise<boolean> {
  const payload: LeadPayload = {
    fullName: formData.fullName,
    email: formData.email,
    phone: formData.phone,
    workExperience: formData.workExperience,
    specialization: formData.specialization,
    courseName: context.course_name,
    courseDegree: context.course_degree,
    university: context.university,
    universityCode: context.university_code,
    formTrigger: context.form_trigger,
    pageUrl: context.page_url,
  };

  const response = await captureLead(payload);
  return response.success;
}
