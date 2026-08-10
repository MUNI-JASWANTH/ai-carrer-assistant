import { AlertCircle, RefreshCw } from "lucide-react";

export default function AuthError({ error }) {
  const authDisabled = import.meta.env.VITE_AUTH_DISABLED === "true";

  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center p-6">
      <div className="card max-w-lg w-full space-y-5">
        <div className="flex items-start gap-3">
          <AlertCircle size={22} className="text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <h1 className="text-white font-bold text-lg">Authentication unavailable</h1>
            <p className="text-slate-400 text-sm mt-2 leading-relaxed">{error}</p>
          </div>
        </div>

        <div className="bg-navy-700/50 border border-navy-600 rounded-lg p-4 space-y-2">
          <p className="text-slate-300 text-sm font-medium">To fix this locally:</p>
          <ol className="text-slate-400 text-sm list-decimal list-inside space-y-1">
            <li>Start Keycloak: <code className="text-brand-400">docker compose up keycloak</code></li>
            <li>Create realm <code className="text-brand-400">career-assistant</code> and client <code className="text-brand-400">career-assistant-frontend</code></li>
            <li>Add redirect URI: <code className="text-brand-400">http://localhost:3000/*</code></li>
            <li>Or set <code className="text-brand-400">VITE_AUTH_DISABLED=true</code> in <code className="text-brand-400">.env</code> to skip auth in dev</li>
          </ol>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          <RefreshCw size={16} />
          Retry connection
        </button>

        {!authDisabled && (
          <p className="text-slate-600 text-xs text-center">
            Copy <code className="text-slate-500">.env.example</code> to <code className="text-slate-500">.env</code> and configure your environment.
          </p>
        )}
      </div>
    </div>
  );
}
