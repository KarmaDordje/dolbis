const fs = require('fs');
const path = require('path');

const pages = [
  { path: 'src/app/projects/page.tsx', name: 'Projects & Realizations' },
  { path: 'src/app/offer/page.tsx', name: 'Our Offer' },
  { path: 'src/app/fuel/page.tsx', name: 'Fuel / Briquettes' },
  { path: 'src/app/about/page.tsx', name: 'About Us' },
  { path: 'src/app/contact/page.tsx', name: 'Contact' },
  { path: 'src/app/privacy/page.tsx', name: 'Privacy Policy' },
  { path: 'src/app/faq/page.tsx', name: 'FAQ' }
];

pages.forEach(page => {
  const fullPath = path.join(__dirname, page.path);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const content = `export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-900">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-4">${page.name}</h1>
        <p className="text-lg text-gray-600">This is a placeholder proof of concept page.</p>
        <a href="/" className="mt-8 inline-block text-blue-600 hover:underline">Back to Home</a>
      </div>
    </div>
  );
}
`;
  fs.writeFileSync(fullPath, content);
  console.log('Created', page.path);
});
