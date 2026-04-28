const headingClasses = {
  2: "text-[32px] lg:text-[48px]",
  3: "text-[24px] lg:text-[36px]",
};

const PolicyLayout = ({ title, lastUpdated, body }) => {
  return (
    <div className="min-h-screen bg-white text-[#24201F]">
      <main role="main" id="main" className="anchor">
        <div className="shopify-policy__container mx-auto max-w-[921px] px-6 py-12 lg:px-8 lg:py-16">
          <div className="shopify-policy__title h1 text-center">
            <h1 className="text-[36px] font-medium leading-none tracking-[-0.04em] lg:text-[60px]">
              {title}
            </h1>
          </div>

          <div className="shopify-policy__body mt-10">
            <div className="rte prose text-[18px] lg:text-[20px] leading-7 text-[#24201F]">
              {lastUpdated ? (
                <p>
                  <br />
                  <strong>Last Updated:</strong> {lastUpdated}
                </p>
              ) : null}

              {body.map((block, index) => {
                if (block.type === "heading") {
                  const Tag = `h${block.level}`;
                  return (
                    <Tag
                      key={index}
                      className={`mt-8 font-medium leading-tight tracking-[-0.03em] ${headingClasses[block.level]}`}
                    >
                      {block.text}
                    </Tag>
                  );
                }

                if (block.type === "list") {
                  return (
                    <ul key={index} className="list-disc space-y-1 pl-6">
                      {block.items.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  );
                }

                return (
                  <p key={index} className="leading-[1.7]">
                    {block.html ? (
                      <span dangerouslySetInnerHTML={{ __html: block.html }} />
                    ) : (
                      block.text
                    )}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PolicyLayout;
