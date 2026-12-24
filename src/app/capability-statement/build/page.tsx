import CapabilityWizard from '../_components/CapabilityWizard';
import LegalDisclaimer from '@/components/legal/LegalDisclaimer';
import { FREE_TOOL_DATA_NOTES } from '@/lib/legalNotices';

export default function CapabilityStatementBuildPage() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <main className="px-4 py-12 sm:py-16">
        <div className="mx-auto mb-8 max-w-3xl">
          <LegalDisclaimer kind="freeTool" dataNote={FREE_TOOL_DATA_NOTES.capabilityStatement} />
        </div>
        <CapabilityWizard />
      </main>
    </div>
  );
}
