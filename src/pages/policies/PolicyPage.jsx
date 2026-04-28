import { useParams } from "react-router-dom";
import PolicyLayout from "./PolicyLayout";
import policyPages from "./policyPageData";

const policyAliases = {
  privacy: "privacy",
  "privacy-policy": "privacy",
  "privacy-choices": "privacy",
  terms: "terms",
  "terms-of-service": "terms",
  shipping: "shipping",
  "shipping-policy": "shipping",
  refunds: "refunds",
  "refund-policy": "refunds",
  "payment-policy": "payment-policy",
  "payment-billing-policy": "payment-policy",
};

const PolicyPage = () => {
  const { type } = useParams();
  const policyKey = policyAliases[type] || type;
  const policy = policyPages[policyKey];

  if (!policy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-bluum-text-secondary">Policy not found.</p>
      </div>
    );
  }

  return <PolicyLayout {...policy} />;
};

export default PolicyPage;
