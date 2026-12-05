import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SiteFooter, SiteHeader, WhatsAppChooser } from "@/components/school/site-chrome";
import { schoolContent } from "@/content/site";
import {
  getClassesForCampus,
  isCampusId,
  submitAdmissionsEnquiry,
  type AdmissionFormErrors,
  type AdmissionFormValues,
} from "@/lib/admissions";

export const Route = createFileRoute("/admissions")({
  validateSearch: (search: Record<string, unknown>) => ({
    ...(isCampusId(typeof search.campus === "string" ? search.campus : "")
      ? { campus: search.campus as "pur-road" | "rama-vihar" }
      : {}),
    ...(typeof search.schoolClass === "string" ? { schoolClass: search.schoolClass } : {}),
  }),
  head: () => ({
    meta: [
      { title: schoolContent.admissions.metaTitle },
      { name: "description", content: schoolContent.admissions.metaDescription },
      { property: "og:title", content: schoolContent.admissions.metaTitle },
      { property: "og:description", content: schoolContent.admissions.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdmissionsPage,
});

function AdmissionsPage() {
  const search = Route.useSearch();
  const formCopy = schoolContent.admissions.form;
  const [values, setValues] = useState<AdmissionFormValues>(() => {
    const campus = search.campus && isCampusId(search.campus) ? search.campus : "";
    const classes = campus ? getClassesForCampus(campus) : [];
    const schoolClass = classes.some((item) => item.label === search.schoolClass)
      ? search.schoolClass ?? ""
      : "";

    return {
      studentName: "",
      parentName: "",
      mobile: "",
      email: "",
      campus,
      schoolClass,
      consent: false,
    };
  });
  const [errors, setErrors] = useState<AdmissionFormErrors>({});
  const [notice, setNotice] = useState("");

  const updateValue = <K extends keyof AdmissionFormValues>(key: K, value: AdmissionFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setNotice("");
  };

  const handleCampusChange = (value: string) => {
    if (!isCampusId(value)) return;
    setValues((current) => ({
      ...current,
      campus: value,
      schoolClass: getClassesForCampus(value).some((item) => item.label === current.schoolClass)
        ? current.schoolClass
        : "",
    }));
    setNotice("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = submitAdmissionsEnquiry(values);
    setErrors(result.errors);
    setNotice(result.notice);
  };

  const availableClasses = values.campus ? getClassesForCampus(values.campus) : [];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="site-section site-section--compact">
          <div className="site-container admissions-intro">
            <h1 className="admissions-title">{schoolContent.admissions.title}</h1>
            <div>
              <p className="section-copy mb-8">{schoolContent.admissions.introduction}</p>
              <ol className="admissions-steps list-none p-0">
                {schoolContent.admissions.steps.map((step) => (
                  <li key={step.title} className="admissions-step">
                    <h2 className="font-medium">{step.title}</h2>
                    <p className="text-sm text-slate">{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="site-container admissions-form-section" aria-labelledby="admission-form-title">
          <div className="admissions-form-layout">
            <div className="admissions-form-copy">
              <h2 id="admission-form-title" className="section-heading">
                {formCopy.title}
              </h2>
              <p className="section-copy">{formCopy.introduction}</p>
            </div>

            <form className="admissions-form" noValidate onSubmit={handleSubmit}>
              <div className="form-fields-grid">
                <div className="form-field">
                  <Label className="form-field-label" htmlFor="student-name">{formCopy.studentName}</Label>
                  <input
                    id="student-name"
                    className="form-control"
                    autoComplete="name"
                    value={values.studentName}
                    aria-invalid={Boolean(errors.studentName)}
                    aria-describedby={errors.studentName ? "student-name-error" : undefined}
                    onChange={(event) => updateValue("studentName", event.target.value)}
                  />
                  {errors.studentName ? <p id="student-name-error" className="form-error">{errors.studentName}</p> : null}
                </div>
                <div className="form-field">
                  <Label className="form-field-label" htmlFor="parent-name">{formCopy.parentName}</Label>
                  <input
                    id="parent-name"
                    className="form-control"
                    autoComplete="name"
                    value={values.parentName}
                    aria-invalid={Boolean(errors.parentName)}
                    aria-describedby={errors.parentName ? "parent-name-error" : undefined}
                    onChange={(event) => updateValue("parentName", event.target.value)}
                  />
                  {errors.parentName ? <p id="parent-name-error" className="form-error">{errors.parentName}</p> : null}
                </div>
                <div className="form-field">
                  <Label className="form-field-label" htmlFor="mobile-number">{formCopy.mobile}</Label>
                  <input
                    id="mobile-number"
                    className="form-control"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    value={values.mobile}
                    aria-invalid={Boolean(errors.mobile)}
                    aria-describedby={errors.mobile ? "mobile-error" : undefined}
                    onChange={(event) => updateValue("mobile", event.target.value)}
                  />
                  {errors.mobile ? <p id="mobile-error" className="form-error">{errors.mobile}</p> : null}
                </div>
                <div className="form-field">
                  <Label className="form-field-label" htmlFor="email-address">{formCopy.email}</Label>
                  <input
                    id="email-address"
                    className="form-control"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    onChange={(event) => updateValue("email", event.target.value)}
                  />
                  {errors.email ? <p id="email-error" className="form-error">{errors.email}</p> : null}
                </div>
                <div className="form-field">
                  <Label className="form-field-label" id="campus-label">{formCopy.campus}</Label>
                  <Select value={values.campus} onValueChange={handleCampusChange}>
                    <SelectTrigger
                      className="form-control"
                      aria-labelledby="campus-label"
                      aria-invalid={Boolean(errors.campus)}
                      aria-describedby={errors.campus ? "campus-error" : undefined}
                    >
                      <SelectValue placeholder={formCopy.chooseCampus} />
                    </SelectTrigger>
                    <SelectContent>
                      {schoolContent.campuses.map((campus) => (
                        <SelectItem key={campus.id} value={campus.id}>{campus.shortName}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.campus ? <p id="campus-error" className="form-error">{errors.campus}</p> : null}
                </div>
                <div className="form-field">
                  <Label className="form-field-label" id="class-label">{formCopy.schoolClass}</Label>
                  <Select
                    value={values.schoolClass}
                    onValueChange={(value) => updateValue("schoolClass", value)}
                    disabled={!values.campus}
                  >
                    <SelectTrigger
                      className="form-control"
                      aria-labelledby="class-label"
                      aria-invalid={Boolean(errors.schoolClass)}
                      aria-describedby={errors.schoolClass ? "class-error" : undefined}
                    >
                      <SelectValue placeholder={values.campus ? formCopy.chooseClass : formCopy.chooseCampusFirst} />
                    </SelectTrigger>
                    <SelectContent>
                      {availableClasses.map((schoolClass) => (
                        <SelectItem key={schoolClass.label} value={schoolClass.label}>{schoolClass.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.schoolClass ? <p id="class-error" className="form-error">{errors.schoolClass}</p> : null}
                </div>
              </div>

              <div className="form-field">
                <div className="consent-row">
                  <Checkbox
                    id="consent"
                    checked={values.consent}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "consent-error" : undefined}
                    onCheckedChange={(checked) => updateValue("consent", checked === true)}
                  />
                  <Label className="consent-label" htmlFor="consent">{formCopy.consent}</Label>
                </div>
                {errors.consent ? <p id="consent-error" className="form-error">{errors.consent}</p> : null}
              </div>

              <Button type="submit" variant="editorial" size="editorial" className="w-fit">
                {formCopy.submit}
              </Button>
              {notice ? <p className="form-result" role="status">{notice}</p> : null}
            </form>
          </div>
        </section>
        <div className="site-container py-8">
          <p className="sr-only">{schoolContent.admissions.title}</p>
        </div>
      </main>
      <WhatsAppChooser />
      <SiteFooter />
    </div>
  );
}