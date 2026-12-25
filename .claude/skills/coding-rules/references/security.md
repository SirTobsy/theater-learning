# Security

Read this when handling external input, escaping output, file uploads, authentication, secrets, logging, error messages, or dependencies.


### Treat All External Input as Untrusted

All input from outside the trust boundary must be treated as untrusted. This includes:

- HTTP requests
- form input
- file uploads
- message queues
- CLI input
- environment variables
- webhooks
- external APIs
- database content originating from users or third parties

Validate input at system boundaries. Enforce domain invariants where they matter. Reject invalid data early and clearly.

### Use Context-Appropriate Escaping and Encoding

Do not render untrusted data into HTML, SQL, shell commands, templates, logs, PDFs, or other outputs without the appropriate protections for that context.

Prefer framework and library mechanisms for escaping, encoding, parameterization, and templating.

Examples:

- escape output for HTML contexts
- use parameterized queries for SQL
- avoid shell interpolation of untrusted values
- sanitize only where appropriate for the output context

### Validate File Uploads and Parsed Files

Files should be validated before processing:

- expected type
- size limits
- content or structure where appropriate
- safe storage location
- safe parsing path

Do not trust file extensions alone.

### Never Execute Untrusted Code or Commands

Do not use mechanisms that execute code or commands derived from untrusted input, including equivalents of:

- eval
- dynamic code execution
- shell execution with unsanitized input
- unsafe template execution

If dynamic behavior is required, use constrained interpreters, allow-lists, or explicit domain-specific parsing.

### Use Established Security Mechanisms

Do not invent custom authentication, authorization, hashing, encryption, token handling, or security-sensitive parsing when proven libraries and platform mechanisms already exist.

Use established, maintained, and well-reviewed tools.

### Enforce Access Control Deliberately

Protect sensitive data and operations with explicit authentication and authorization checks at trusted boundaries.

Do not rely on hidden URLs, client-side checks, or obscurity as a security control.

### Never Store Secrets in Source Code

Do not commit API keys, passwords, tokens, certificates, or connection secrets to source control or checked-in configuration.

Use environment-specific secret storage appropriate to the environment, such as:

- secret managers
- vaults
- deployment platform secrets
- local uncommitted environment files for development

### Do Not Log Sensitive Data

Never log secrets or high-risk sensitive information such as:

- passwords
- authentication tokens
- full payment details
- private keys
- raw personal data that is not operationally necessary

Logs should help diagnose systems without becoming a secondary data leak.

### Do Not Leak Internal Errors to End Users

Do not expose stack traces, internal file paths, SQL errors, framework internals, or implementation details to users.

Return safe external error messages. Log full internal details at appropriate operational boundaries.

### Keep Dependencies Updated and Review Risk Regularly

Monitor dependencies for known vulnerabilities and maintain them responsibly. Remove unmaintained or high-risk dependencies when practical.

Project-specific tooling and processes for this should be defined separately, but the coding rule is simple: do not knowingly rely on avoidably vulnerable dependencies.

