# AddressBook Frontend (Angular)

## Quick start

1. Unzip the project.
2. Open the folder in VS Code.
3. Install Node.js (v18+ recommended) and npm.
4. Run:
   ```
   npm install
   npm run start
   ```
5. The app will open at http://localhost:4200 (Angular CLI). If it fails, run `npx ng serve`.

## Notes
- The frontend expects the backend API at https://localhost:5001/api by default. If your backend runs on a different port, edit `src/app/services/contacts.service.ts` and `src/app/services/auth.service.ts` to point to the correct URL.
