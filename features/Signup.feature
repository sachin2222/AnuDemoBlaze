@Smoke
Feature: SignUp

@ValidUserSignup
Scenario: User Registartion successfully
    Given user is on demo Blaze Application
    When user clicks on signup button on Home Page
    And user enters username "sachin7000" and passsword "anu@1234" on signup window
    And user clicks on signup Button and user should see message "Sign up successful."


@ExistingUserSignup
Scenario: User Registartion of existing user
    Given user is on demo Blaze Application
    When user clicks on signup button on Home Page
    And user enters username "sachin700" and passsword "anu@1234" on signup window
    And user clicks on signup Button and user should see message "This user already exist."




  