# Tool library - stage 1

Build an HTTP service for a neighbourhood tool library. It knows which tools exist, who borrowed them and what is owed for late returns.

## 1. Delivery

Plain JavaScript for Node 22 or newer, no packages. The service starts with `node server.mjs` from the stage folder, listens on `0.0.0.0` and reads the port from `PORT` (default 8080). It must answer `GET /health` within 10 seconds of starting. State may live in memory in this stage. Include a `RUN.md` with the exact command.

## 2. General rules

- Bodies and answers are JSON. Answers with a body use `Content-Type: application/json`; adding a charset is fine.
- Every error has this shape: `{"error":{"code":"<code>","message":"<any text>"}}`.
- A body that is not valid JSON gives `400` with code `bad_json`.
- A body that is valid JSON but breaks a field rule gives `422` with code `invalid`. A body that is not an object also gives `422`. Unknown extra fields are ignored.
- An integer field accepts only a JSON integer: `true`, `"3"`, `3.5` and `null` are invalid.
- An unknown route gives `404` with code `not_found`.
- A rejected request changes nothing.
- Every answer arrives within 1 second, with up to 5,000 loans stored.

## 3. Tools

`POST /tools` with `{"id":"drill-1","name":"Hammer drill","copies":2}` answers `201` with the tool: `{"id":"drill-1","name":"Hammer drill","copies":2,"available":2}`.

- `id`: 1 to 20 characters, only lowercase letters, digits and `-`.
- `name`: text of 1 to 60 characters.
- `copies`: integer from 1 to 50.
- An `id` that already exists gives `409` with code `duplicate`.

`GET /tools` answers `200` with `{"tools":[...]}`, ordered by `id`. `available` is `copies` minus the loans of that tool that are still open.

## 4. Borrowing

`POST /loans` with `{"request_id":"r-1","tool_id":"drill-1","member":"ana","day":10}` answers `201` with
`{"loan_id":1,"tool_id":"drill-1","member":"ana","day":10,"due_day":17,"returned_day":null,"late_fee":0}`.

- `request_id`: text of 1 to 40 characters. `tool_id`: text. `member`: text of 1 to 40 characters. `day`: integer from 0 to 3650.
- `loan_id` starts at 1 after a reset and grows by 1 for each loan created. `due_day` is `day` plus 7.

Checks run in this order, and the first that fails decides the answer:

1. field rules (`422 invalid`);
2. a `request_id` used before: with the same `tool_id`, `member` and `day`, answer `200` with the loan as it is now, and create nothing; with any of them different, `409 request_reused`. Only requests that created a loan count as used;
3. unknown `tool_id` (`404 unknown_tool`);
4. the member already has 3 open loans (`409 member_limit`);
5. no copy is available (`409 none_available`).

## 5. Returning

`POST /loans/{loan_id}/return` with `{"day":20}` answers `200` with the loan, now with `returned_day` and `late_fee`.

- `day`: integer from 0 to 3650. A day before the loan's own `day` is `422 invalid`.
- `late_fee` is 25 for each day after `due_day`, and never more than 500. Returning on `due_day` costs 0.
- Order of checks: field rules, then unknown loan (`404 unknown_loan`), then already returned (`409 already_returned`), then a day before the loan's day (`422 invalid`).

## 6. A member's loans

`GET /members/{member}/loans?status=open` answers `200` with `{"loans":[...]}`, ordered by `due_day` and then by `loan_id`. `status` is `open` (the default) or `all`; any other value gives `422 invalid`. A member without loans gives an empty list.

## 7. Moving the data

`GET /export` answers `200` with `{"version":1,"tools":[{"id","name","copies"}],"loans":[...]}`, where each loan also carries its `request_id`. Both lists are complete, returned loans included.

`POST /import` with such a document replaces the whole state and answers `204` with no body. After it, the service behaves exactly as the exported one did: repeated `request_id` values, counters, fees and availability included. A document that breaks any rule of this specification (wrong version, field rules, a loan of an unknown tool, more open loans than copies, repeated ids, a wrong `due_day` or `late_fee`) gives `422 invalid` and leaves the state as it was.

## 8. Test support

`POST /_test/reset` empties everything and answers `204` with no body.
