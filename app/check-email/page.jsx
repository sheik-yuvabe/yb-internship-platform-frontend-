export default function CheckEmailPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
        <h1 className="mb-4 text-center text-2xl font-bold text-gray-900 dark:text-white">
          Check Your Email
        </h1>
        <p className="mb-4 text-center text-gray-600 dark:text-gray-400">
          A confirmation link has been sent to your email address. Please click
          the link to verify your account.
        </p>
      </div>
    </div>
  );
}
