import { PracticeFormPage } from "../../pageObjects/practiceFormPage";

describe("DemoQA Practice Form - Final Task", () => {
  it("Fills the practice form and validates every labeled row", () => {
    const student = {
      firstName: "John",
      lastName: "Williams",
      email: "johnwilliams@example.com",
      gender: "Male",
      mobile: "1234567890",
      dateOfBirth: {
        day: 28,
        month: "February",
        year: "1930",
        result: "28 February,1930",
      },
      subject: "Economics",
      hobby: "Music",
      picturePath: "files/profile-picture.png",
      pictureName: "profile-picture.png",
      address: "123 Test Street, Riga",
      state: "NCR",
      city: "Delhi",
    };

    PracticeFormPage.visit();
    PracticeFormPage.removeFixedBanner();

    PracticeFormPage.typeFirstName(student.firstName);
    PracticeFormPage.typeLastName(student.lastName);
    PracticeFormPage.typeEmail(student.email);
    PracticeFormPage.selectGender(student.gender);
    PracticeFormPage.typeMobile(student.mobile);
    PracticeFormPage.setDateOfBirth(
      student.dateOfBirth.day,
      student.dateOfBirth.month,
      student.dateOfBirth.year
    );
    PracticeFormPage.setSubject(student.subject);
    PracticeFormPage.selectHobby(student.hobby);
    PracticeFormPage.uploadPicture(student.picturePath);
    PracticeFormPage.typeCurrentAddress(student.address);
    PracticeFormPage.selectState(student.state);
    PracticeFormPage.selectCity(student.city);
    PracticeFormPage.submit();

    PracticeFormPage.modalTitle.should(
      "have.text",
      "Thanks for submitting the form"
    );

    PracticeFormPage.validateResultRow(
      "Student Name",
      `${student.firstName} ${student.lastName}`
    );
    PracticeFormPage.validateResultRow("Student Email", student.email);
    PracticeFormPage.validateResultRow("Gender", student.gender);
    PracticeFormPage.validateResultRow("Mobile", student.mobile);
    PracticeFormPage.validateResultRow(
      "Date of Birth",
      student.dateOfBirth.result
    );
    PracticeFormPage.validateResultRow("Subjects", student.subject);
    PracticeFormPage.validateResultRow("Hobbies", student.hobby);
    PracticeFormPage.validateResultRow("Picture", student.pictureName);
    PracticeFormPage.validateResultRow("Address", student.address);
    PracticeFormPage.validateResultRow(
      "State and City",
      `${student.state} ${student.city}`
    );
  });
});


