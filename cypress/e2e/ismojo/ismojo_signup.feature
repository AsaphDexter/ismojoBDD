Feature: Ismojo Sign Up

  @dev 
  Scenario Outline: User should be able to retrieve OTP and complete the sign up form as someone from <country>
    Given I am on the home page
    When I insert the email
    And I checked terms
    And I click the "Next" button
    Then I insert the OTP
    When I insert "2000-10-10" in the "input#date"
    And I select the country as "<country>"
    And I fill the signup form with:
      | First Name          | <firstName>          |
      | Last Name           | <lastName>           |
      | Phone Number        | <phone>              |
      | Country Code        | <countryCode>        |
      | Parent Email        | <parentEmail>        |
      | Parent Number       | <parentNumber>       |
      | Last Grade CGPA/%   | <cgpa>               |
      | Current Class/Grade | <grade>              |
      | School Name         | <school>             |
      | Hobbies             | <hobbies>            |
      | Residence Country   | <residenceCountry>   |
      | City                | <city>               |
      | Promo Code(Optional)| <promo>              |

  Examples:
    | country  | firstName | lastName | countryCode | phone       | parentEmail           | parentNumber | cgpa | grade                | school         | hobbies  | residenceCountry | city  | promo  |
    | Nigeria  | Chiamaka  | Okafor   | +234        | 8031234567  | parent@example.com    | 8032123456   | 4.5  | Grade 12/Year 13     | Ibu's Grammar  | Football | Nigeria          | Lagos | VISKIT |
    | Ghana    | Ama       | Mensah   | +233        | 244123456   | parent2@example.com   | 244212345    | 3.8  | Grade 10/Year 11     | Accra Academy  | Music    | Ghana            | Accra |        |
