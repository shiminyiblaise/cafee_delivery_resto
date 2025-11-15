# Contributing to Figure EAT Out CAFÉ

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Code of Conduct
- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other contributors

## Getting Started

### 1. Fork the Repository
Fork the project on GitHub and clone your fork locally.

### 2. Set Up Development Environment
```bash
git clone https://github.com/your-username/cafe-app.git
cd cafe-app
npm install
npm run dev
```

### 3. Create a Branch
```bash
git checkout -b feature/your-feature-name
```

## Development Guidelines

### Code Style
- Follow the existing code style
- Use TypeScript for type safety
- Run ESLint before committing: `npm run lint`
- Format code with Prettier
- Write meaningful commit messages

### Component Guidelines
- Keep components small and focused
- Use functional components with hooks
- Implement proper TypeScript types
- Add comments for complex logic
- Ensure components are reusable

### Testing
- Test all new features manually
- Verify responsiveness on different screen sizes
- Check browser compatibility
- Test with different user roles (admin/customer)

### Security
- Sanitize all user inputs
- Never commit sensitive data
- Follow security best practices
- Report security issues privately

## Pull Request Process

### 1. Update Documentation
- Update README.md if needed
- Add comments to complex code
- Update CHANGELOG.md

### 2. Commit Your Changes
```bash
git add .
git commit -m "feat: add new feature"
```

### 3. Push to Your Fork
```bash
git push origin feature/your-feature-name
```

### 4. Create Pull Request
- Provide a clear description
- Reference any related issues
- Include screenshots for UI changes
- Ensure all checks pass

## Commit Message Format
```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

## Questions?
Feel free to open an issue for any questions or clarifications.

## License
By contributing, you agree that your contributions will be licensed under the same license as the project.
