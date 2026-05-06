# Pull Request Template

## Description

<!-- Provide a clear and concise description of the changes -->

## Type of Change

- [ ] Feature (non-breaking change that adds functionality)
- [ ] Bug fix (non-breaking change that fixes an issue)
- [ ] Refactor (code change that neither fixes nor adds functionality)
- [ ] Performance improvement
- [ ] Documentation update
- [ ] Security fix
- [ ] CI/CD or build process change

## AI Generation Impact

<!-- If this PR affects AI generation pipeline, describe impact -->

- [ ] This PR modifies AI prompt construction
- [ ] This PR changes AI response parsing
- [ ] This PR affects generation context/token management
- [ ] This PR introduces a new generation mode
- [ ] N/A - No AI generation changes

## Testing Checklist

- [ ] Unit tests added/updated
- [ ] Integration tests cover API changes
- [ ] Tested with real AI provider (Claude/GPT-4)
- [ ] Tested preview sandbox isolation
- [ ] Tested responsive layouts (desktop/tablet/mobile)
- [ ] Verified error states and edge cases

## Security Checklist

- [ ] Input validation (Zod schemas) added/updated
- [ ] No secrets or credentials in code
- [ ] DOMPurify sanitization applied to AI-generated content
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS prevention (content escaping, CSP headers)
- [ ] Rate limiting considered for new endpoints
- [ ] RLS policies reviewed for new/modified tables

## Deployment Impact

- [ ] Database migration required
- [ ] Environment variables added/removed
- [ ] New API endpoints added
- [ ] External service configuration changed
- [ ] Breaking change to existing API contracts

## Preview

<!-- If applicable, add screenshots or loom links -->

## Related Issues

<!-- Link to related issues: Closes #123, Fixes #456 -->

## Additional Context

<!-- Any additional information that would help reviewers -->
