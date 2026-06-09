@Smoke
Feature: Login Test

    Background:
        Given user is on demo Blaze Application

    @ValidLogin
    Scenario: Valid Login Test
        When user enters username "anu600" and passsword "anu@1234"
        Then user clicks on login Button
        And user should see its Name "anu600" with welcome title


    @InvalidLogin
    Scenario: InValid Login Test
        When user enters username "test1234" and passsword "anu@1234"
        And user clicks on login Button and user should see warning alert popup with message "User does not exist."
