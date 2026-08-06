import { useState } from 'react';
import { useStepFocus } from '@/hooks/useStepFocus';

interface RunnerStartProps {
  readonly onBegin: (subject: string) => void;
}

export function RunnerStart({ onBegin }: RunnerStartProps) {
  const [subject, setSubject] = useState('');
  const inputRef = useStepFocus<HTMLInputElement>('start');
  const begin = () => {
    onBegin(subject.trim());
  };

  return (
    <>
      <label className="runner__subject" htmlFor="runnerSubject">
        What are you weighing?
      </label>
      <input
        type="text"
        id="runnerSubject"
        ref={inputRef}
        maxLength={140}
        autoComplete="off"
        placeholder="Taking the promotion, cutting the project, sending the message…"
        value={subject}
        onChange={(event) => {
          setSubject(event.target.value);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            begin();
          }
        }}
      />
      <div className="runner__actions">
        <button type="button" className="button button--primary" onClick={begin}>
          Begin
        </button>
        <button type="button" className="button" onClick={begin}>
          Skip the label
        </button>
      </div>
    </>
  );
}
