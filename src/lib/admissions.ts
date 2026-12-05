import { schoolContent, type CampusId, type SchoolClass } from "@/content/site";

export type AdmissionFormValues = {
  studentName: string;
  parentName: string;
  mobile: string;
  email: string;
  campus: CampusId | "";
  schoolClass: string;
  consent: boolean;
};

export type AdmissionFormErrors = Partial<Record<keyof AdmissionFormValues, string>>;

export type AdmissionSubmission = {
  isValid: boolean;
  errors: AdmissionFormErrors;
  notice: string;
};

export function isCampusId(value: string): value is CampusId {
  return schoolContent.campuses.some((campus) => campus.id === value);
}

export function getClassesForCampus(campusId: CampusId): SchoolClass[] {
  return schoolContent.classes.filter((schoolClass) => Boolean(schoolClass.campuses[campusId]));
}

export function getClassOfferings(className: string) {
  const schoolClass = schoolContent.classes.find((item) => item.label === className);
  if (!schoolClass) return [];

  return schoolContent.campuses.flatMap((campus) => {
    const offer = schoolClass.campuses[campus.id];
    return offer ? [{ campusId: campus.id, ...offer }] : [];
  });
}

export function isValidIndianMobile(value: string): boolean {
  return /^[6-9]\d{9}$/.test(value.trim());
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function submitAdmissionsEnquiry(values: AdmissionFormValues): AdmissionSubmission {
  const errors: AdmissionFormErrors = {};
  const formCopy = schoolContent.admissions.form;

  if (!values.studentName.trim()) errors.studentName = formCopy.errors.studentName;
  if (!values.parentName.trim()) errors.parentName = formCopy.errors.parentName;
  if (!isValidIndianMobile(values.mobile)) errors.mobile = formCopy.errors.mobile;
  if (values.email.trim() && !isValidEmail(values.email)) errors.email = formCopy.errors.email;
  if (!values.campus || !isCampusId(values.campus)) errors.campus = formCopy.errors.campus;
  if (
    !values.campus ||
    !getClassesForCampus(values.campus).some((schoolClass) => schoolClass.label === values.schoolClass)
  ) {
    errors.schoolClass = formCopy.errors.schoolClass;
  }
  if (!values.consent) errors.consent = formCopy.errors.consent;

  const isValid = Object.keys(errors).length === 0;
  return {
    isValid,
    errors,
    notice: isValid ? formCopy.previewNotice : "",
  };
}