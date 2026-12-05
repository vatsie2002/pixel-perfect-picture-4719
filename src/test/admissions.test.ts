import { describe, expect, it } from "vitest";
import { getClassesForCampus, getClassOfferings, isValidIndianMobile } from "@/lib/admissions";

describe("admissions facts", () => {
  it("offers Playgroup through Grade 3 at Rama Vihar and Grades 4 through 8 only at Pur Road", () => {
    const ramaViharClasses = getClassesForCampus("rama-vihar").map((schoolClass) => schoolClass.label);
    const purRoadClasses = getClassesForCampus("pur-road").map((schoolClass) => schoolClass.label);

    expect(ramaViharClasses).toEqual([
      "Playgroup",
      "Nursery",
      "Junior KG",
      "Senior KG",
      "Grade 1",
      "Grade 2",
      "Grade 3",
    ]);
    expect(purRoadClasses.slice(-5)).toEqual(["Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8"]);
  });

  it("shows 30 students and two teachers for early years, and the specified Grade 1 campus sizes", () => {
    expect(getClassOfferings("Senior KG")).toEqual([
      { campusId: "pur-road", studentsPerClass: 30, teachersPerClass: 2 },
      { campusId: "rama-vihar", studentsPerClass: 30, teachersPerClass: 2 },
    ]);
    expect(getClassOfferings("Grade 1")).toEqual([
      { campusId: "pur-road", studentsPerClass: 32 },
      { campusId: "rama-vihar", studentsPerClass: 30, teachersPerClass: 2 },
    ]);
  });

  it("accepts only 10-digit Indian mobile numbers beginning with 6 through 9", () => {
    expect(isValidIndianMobile("9876543210")).toBe(true);
    expect(isValidIndianMobile("1234567890")).toBe(false);
    expect(isValidIndianMobile("987654321")).toBe(false);
  });
});