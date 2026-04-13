import useUIStore from '../../store/uiStore'

const AgeGateModal = () => {
  const { showAgeGate, acceptAgeGate, declineAgeGate } = useUIStore()

  if (!showAgeGate) return null

  return (
    <div className="age-gate-overlay">
      <div className="bg-white rounded-bluum-xl shadow-2xl max-w-[560px] w-[90vw] mx-4 animate-scale-in overflow-hidden">
        {/* Logo */}
        <div className="pt-10 pb-4 text-center">
          <span className="text-[42px] font-semibold tracking-tight text-bluum-text">
            bl<span style={{ display: 'inline-block', transform: 'scaleY(1.1)' }}>uu</span>m
          </span>
        </div>

        {/* Content */}
        <div className="px-8 pb-4 text-center">
          <h2 className="text-lg font-semibold text-bluum-text mb-2">
            You must be at least 21 to visit this site.
          </h2>
          <p className="text-sm text-bluum-text-secondary">
            By entering this site, you are accepting our Terms of Service
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 px-8 pb-6">
          <button
            onClick={declineAgeGate}
            className="flex-1 py-4 px-6 rounded-bluum border border-bluum-border text-bluum-text font-medium text-[15px] hover:bg-bluum-bg-alt transition-colors"
          >
            Decline
          </button>
          <button
            onClick={acceptAgeGate}
            className="flex-1 py-4 px-6 rounded-bluum bg-bluum-bg-alt text-bluum-text font-medium text-[15px] hover:bg-bluum-bg-card transition-colors"
          >
            Accept
          </button>
        </div>

        {/* Disclaimer */}
        <div className="px-8 pb-8">
          <div className="bg-bluum-bg-alt/50 rounded-bluum p-5">
            <p className="text-xs text-bluum-text-secondary leading-relaxed mb-3">
              <strong className="text-bluum-text">DISCLAIMER:</strong> All products sold by Bluum are strictly intended for laboratory research use only. They are not approved for human or animal consumption, or for any form of therapeutic or diagnostic use.
            </p>
            <p className="text-xs text-bluum-text-secondary leading-relaxed mb-3">
              We do not provide usage instructions, dosing guidelines, or any advice regarding the application of our products.
            </p>
            <p className="text-xs text-bluum-text-secondary leading-relaxed">
              This is a research supply company only.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AgeGateModal
