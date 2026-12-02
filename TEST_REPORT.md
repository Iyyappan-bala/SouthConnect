# CS 2205 Unit 3 Test Report

## Test environment

- Local Node.js server
- Chrome browser on Windows
- Test port: `8777` because port `8767` was already occupied by an earlier local preview
- Fictional sample: Arjun Subramanian, Chennai

## Executed results

| Check | Result | Evidence |
|---|---|---|
| GET `/` | Passed | HTTP 200; HTML returned |
| GET `/styles.css` | Passed | HTTP 200; stylesheet returned |
| GET `/script.js` | Passed | HTTP 200; script returned |
| GET preview | Passed | Chrome rendered the “Review your message” summary with six submitted values |
| POST `/api/contact` with valid form data | Passed | HTTP 200; JSON confirmed successful POST receipt |
| Required-field validation | Implemented | Client script blocks incomplete submission and focuses the first invalid field |
| Phone validation | Implemented | Client and server require exactly ten digits |
| Accessible focus states | Implemented | Visible teal/copper focus outline in CSS |
| Responsive layout | Implemented in CSS | Two-column desktop layout changes to one column below 820px and 560px |

## POST response observed

`{"ok":true,"message":"Your message was received successfully through POST."}`

No personal data is stored by the academic server. This report records local browser and HTTP checks only; it does not claim external deployment or a formal automated accessibility score.
