import { cn } from '@/core/utils';
import { WIZARD_STEPS, type WizardStepId } from '../consts/wizard';

type StepperProps = { current: WizardStepId };

export const Stepper = ({ current }: StepperProps) => {
  const currentIndex = WIZARD_STEPS.findIndex((step) => step.id === current);
  return (
    <ol data-stagger className="grid grid-cols-3 gap-2" aria-label="Progress">
      {WIZARD_STEPS.map((step, index) => (
        <li key={step.id} aria-current={index === currentIndex ? 'step' : undefined} className="flex flex-col gap-2">
          <span
            className={cn(
              'h-1 rounded-full transition-[background-color] duration-300 ease-out',
              index <= currentIndex ? 'bg-brand' : 'bg-foreground/10',
            )}
          />
          <span className={cn('text-xs', index === currentIndex ? 'text-foreground' : 'text-subtle-foreground')}>
            <span className="font-mono tabular-nums">0{index + 1}</span> · {step.title}
          </span>
        </li>
      ))}
    </ol>
  );
};
