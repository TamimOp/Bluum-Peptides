import PolicyLayout from "./PolicyLayout";
import policyPages from "./policyPageData";

const staticPageAliases = {
  waiver: "waiver",
  paymentPolicy: "payment-policy",
  "payment-policy": "payment-policy",
};

const StaticPage = ({ type }) => {
  const page = policyPages[staticPageAliases[type] || type];

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-bluum-text-secondary">Page not found.</p>
      </div>
    );
  }

  return <PolicyLayout {...page} />;
};

export default StaticPage;
