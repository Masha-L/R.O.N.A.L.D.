# Security maintenance — December 2026

The unmaintained Create React App toolchain pulled in the vulnerable packages
reported by Dependabot. It is replaced with Vite while retaining React 16,
application components, public assets, and the existing `build` output directory.
The development server binds to loopback, not the public network.

Use Node.js 22.12+ (Node 24 LTS recommended) and npm:

```sh
cd client
npm ci
npm test
npm run build
npm audit
```

The React test environment is Vitest/jsdom. Old template tests now check the
actual application rather than nonexistent template UI or a missing export.
No credentials, production services, data, or account settings are changed.

References: https://react.dev/blog/2025/02/14/sunsetting-create-react-app
and https://vite.dev/guide/ .
