import TrainingLab from '@/components/TrainingLab';
import { DEMO_WORDS } from '@/lib/demo-data';

export const metadata = {
  title: 'Training - LexiTone AI',
};

export default function TrainingPage() {
  return (
    <div className="flex flex-col items-center px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-2xl font-bold text-white">
          Pronunciation Training
        </h1>
        <p className="text-sm text-slate-400">
          Click the speaker to listen, then the mic to record your attempt.
          <br />
          Works best in <span className="text-blue-400">Chrome</span> or{' '}
          <span className="text-blue-400">Edge</span>.
        </p>
      </div>

      <TrainingLab words={DEMO_WORDS} demo />
    </div>
  );
}
