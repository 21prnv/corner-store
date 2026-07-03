const steps = ["Shipping", "Delivery", "Payment", "Review"];

export default function CheckoutSteps({ current }: { current: 1 | 2 | 3 | 4 }) {
  return (
    <ol className="mb-8 flex items-center gap-2 text-sm">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === current;
        const isDone = stepNumber < current;
        return (
          <li key={label} className="flex items-center gap-2">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                isActive
                  ? "bg-neutral-900 text-white"
                  : isDone
                  ? "bg-neutral-400 text-white"
                  : "bg-neutral-200 text-neutral-600"
              }`}
            >
              {stepNumber}
            </span>
            <span className={isActive ? "font-semibold" : "text-neutral-500"}>
              {label}
            </span>
            {stepNumber < steps.length && (
              <span className="mx-1 text-neutral-300">→</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
