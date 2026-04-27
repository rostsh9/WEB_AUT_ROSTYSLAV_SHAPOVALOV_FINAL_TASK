import { BasePage } from "./basePage";

export class PracticeFormPage extends BasePage {
  static get url() {
    return "/automation-practice-form";
  }

  static get firstNameInput() {
    return cy.get("#firstName");
  }

  static get lastNameInput() {
    return cy.get("#lastName");
  }

  static get emailInput() {
    return cy.get("#userEmail");
  }

  static get mobileInput() {
    return cy.get("#userNumber");
  }

  static get dateOfBirthInput() {
    return cy.get("#dateOfBirthInput");
  }

  static get subjectsInput() {
    return cy.get("#subjectsInput");
  }

  static get uploadPictureInput() {
    return cy.get("#uploadPicture");
  }

  static get currentAddressInput() {
    return cy.get("#currentAddress");
  }

  static get stateDropdown() {
    return cy.get("#state");
  }

  static get cityDropdown() {
    return cy.get("#city");
  }

  static get submitButton() {
    return cy.get("#submit");
  }

  static get modalTitle() {
    return cy.get("#example-modal-sizes-title-lg");
  }

  static removeFixedBanner() {
    cy.get("body").then(($body) => {
      if ($body.find("#fixedban").length) {
        cy.get("#fixedban").invoke("remove");
      }
    });
  }

  static genderLabel(gender) {
    return cy.contains("label", gender);
  }

  static hobbyLabel(hobby) {
    return cy.contains("label", hobby);
  }

  static resultRow(label) {
    return cy.contains(".table-responsive td", label).parent("tr");
  }

  static typeFirstName(firstName) {
    this.firstNameInput.type(firstName);
  }

  static typeLastName(lastName) {
    this.lastNameInput.type(lastName);
  }

  static typeEmail(email) {
    this.emailInput.type(email);
  }

  static selectGender(gender) {
    this.genderLabel(gender).click({ force: true });
  }

  static typeMobile(mobile) {
    this.mobileInput.type(mobile);
  }

  static setDateOfBirth(day, month, year) {
    const formattedDay = String(day).padStart(3, "0");

    this.dateOfBirthInput.click();
    cy.get(".react-datepicker__year-select").select(String(year));
    cy.get(".react-datepicker__month-select").select(month);
    cy.get(
      `.react-datepicker__day--${formattedDay}:not(.react-datepicker__day--outside-month)`
    )
      .first()
      .click();
  }

  static setSubject(subject) {
    this.subjectsInput.type(`${subject}{enter}`);
  }

  static selectHobby(hobby) {
    this.hobbyLabel(hobby).click({ force: true });
  }

  static uploadPicture(filePath) {
    this.uploadPictureInput.selectFile(filePath);
  }

  static typeCurrentAddress(address) {
    this.currentAddressInput.type(address);
  }

  static selectState(state) {
    this.stateDropdown.scrollIntoView().click();
    cy.get("#react-select-3-input").type(`${state}{enter}`, { force: true });
  }

  static selectCity(city) {
    this.cityDropdown.click();
    cy.get("#react-select-4-input").type(`${city}{enter}`, { force: true });
  }

  static submit() {
    this.submitButton.scrollIntoView().click({ force: true });
  }

  static validateResultRow(label, value) {
    this.resultRow(label).within(() => {
      cy.get("td").eq(1).should("have.text", value);
    });
  }
}

