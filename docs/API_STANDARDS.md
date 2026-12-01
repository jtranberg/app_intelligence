# API_STANDARDS.md

# App Intelligence API Standards

Version 1.0

---

# Purpose

Every App Intelligence.ca API should be:

* Predictable
* Consistent
* Secure
* Performant
* Easy to integrate
* Easy to maintain

Applications should feel familiar regardless of the underlying project.

---

# REST Philosophy

Resources should be nouns.

Examples

```
/api/users
/api/prospects
/api/properties
/api/customers
```

Avoid verbs.

Bad

```
/getUsers
/updatePlayer
/deleteCustomer
```

Good

```
GET    /api/users
POST   /api/users
PUT    /api/users/:id
PATCH  /api/users/:id
DELETE /api/users/:id
```

---

# HTTP Methods

| Method | Purpose |
| ------ | ------- |
| GET    | Read    |
| POST   | Create  |
| PUT    | Replace |
| PATCH  | Update  |
| DELETE | Remove  |

---

# Response Format

Successful responses

```json
{
  "success": true,
  "data": {}
}
```

Collections

```json
{
  "success": true,
  "count": 50,
  "total": 187661,
  "page": 1,
  "pages": 3754,
  "data": []
}
```

---

# Error Responses

Always return JSON.

```json
{
  "success": false,
  "error": "Prospect not found"
}
```

Include useful messages.

Never expose stack traces in production.

---

# Status Codes

| Code | Meaning               |
| ---- | --------------------- |
| 200  | OK                    |
| 201  | Created               |
| 204  | No Content            |
| 400  | Bad Request           |
| 401  | Unauthorized          |
| 403  | Forbidden             |
| 404  | Not Found             |
| 409  | Conflict              |
| 422  | Validation Error      |
| 429  | Rate Limited          |
| 500  | Internal Server Error |

---

# Pagination

Always paginate large collections.

Example

```
GET /api/prospects?page=3&limit=50
```

Response includes

* total
* page
* pages
* count

---

# Filtering

Prefer query parameters.

```
?league=BCHL

?position=F

?country=Canada
```

Multiple filters should be supported.

---

# Sorting

```
?sort=points

?sort=-goals
```

Ascending

```
sort=name
```

Descending

```
sort=-points
```

---

# Searching

Provide flexible search.

```
?q=Connor

?q=Martone

?q=Canada
```

Support:

* Partial matches
* Case-insensitive matching
* Normalized text
* Numeric identifiers where appropriate

---

# Validation

Validate every request.

Never trust client input.

Validate:

* Required fields
* Types
* Length
* Enumerations
* Object IDs

---

# Authentication

Authentication should be handled before business logic.

Prefer:

* JWT
* OAuth
* Session cookies where appropriate

Never expose secrets.

---

# Logging

Log

* Errors
* Warnings
* Slow requests
* Authentication failures
* External API failures

Avoid logging sensitive data.

---

# Rate Limiting

Support rate limiting for public APIs.

Return

```
429 Too Many Requests
```

when limits are exceeded.

---

# Caching

Cache expensive operations.

Examples

* External APIs
* Dashboard statistics
* Analytics
* Frequently requested data

---

# Versioning

Future APIs should support

```
/api/v1/

/api/v2/
```

Breaking changes require a new version.

---

# Naming Conventions

Use

camelCase

Examples

```
firstName

eliteId

createdAt

updatedAt
```

---

# Documentation

Every endpoint should document

* Purpose
* Parameters
* Example request
* Example response
* Error cases

---

# The App Intelligence.ca API Standard

Every API should be

✓ Predictable

✓ Consistent

✓ Secure

✓ Fast

✓ Documented

✓ Easy to consume

✓ Built for production
