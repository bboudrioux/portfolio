'use client';

import { useEffect, useRef, useState } from 'react';
import { useApp } from '@/context/AppContext';
import type { PageId } from '@/context/AppContext';

type TermLine = { text: string; type: 'prompt' | 'output' | 'blank' };

const SEQUENCE: Array<{ kind: 'prompt'; text: string } | { kind: 'output'; lines: string[] } | { kind: 'blank' }> = [
  { kind: 'prompt', text: 'brian@cb:~$ kubectl get pods --all-namespaces' },
  {
    kind: 'output',
    lines: [
      'NAMESPACE     NAME                        STATUS    AGE',
      'production    api-deployment-7d9f8b      Running   14d',
      'production    web-nextjs-6c4d2a          Running   14d',
      'monitoring    grafana-prometheus-8f3      Running   30d',
    ],
  },
  { kind: 'blank' },
  { kind: 'prompt', text: 'brian@cb:~$ terraform plan -out=prod.tfplan' },
  {
    kind: 'output',
    lines: [
      'Refreshing state... ✓ done',
      '+ aws_eks_cluster.prod      (create)',
      '+ helm_release.nestjs-api   (create)',
      '~ k8s_namespace.staging      (update)',
      'Plan: 2 to add, 1 to change, 0 to destroy',
    ],
  },
  { kind: 'blank' },
];

const CHAR_DELAY = 28;
const CMD_OUTPUT_DELAY = 200;
const OUTPUT_LINE_DELAY = 60;

export default function TerminalHero() {
  const { navigateTo } = useApp();
  const [committed, setCommitted] = useState<TermLine[]>([]);
  const [typing, setTyping] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [done, setDone] = useState(false);
  const [focused, setFocused] = useState(false);
  const [helpInput, setHelpInput] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const cleanupRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-scroll terminal body
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [committed, typing]);

  // Blinking cursor
  useEffect(() => {
    const id = setInterval(() => setShowCursor(p => !p), 530);
    return () => clearInterval(id);
  }, []);

  // Typing sequence
  useEffect(() => {
    let cancelled = false;

    function delay(ms: number): Promise<void> {
      return new Promise(res => {
        const id = setTimeout(res, ms);
        cleanupRef.current = id;
      });
    }

    async function typePrompt(text: string) {
      for (let i = 1; i <= text.length; i++) {
        if (cancelled) return;
        setTyping(text.slice(0, i));
        await delay(CHAR_DELAY);
      }
      if (cancelled) return;
      setCommitted(prev => [...prev, { text, type: 'prompt' }]);
      setTyping('');
    }

    async function showOutputLines(lines: string[]) {
      await delay(CMD_OUTPUT_DELAY);
      for (const line of lines) {
        if (cancelled) return;
        setCommitted(prev => [...prev, { text: line, type: 'output' }]);
        await delay(OUTPUT_LINE_DELAY);
      }
    }

    async function run() {
      await delay(400);
      for (const step of SEQUENCE) {
        if (cancelled) return;
        if (step.kind === 'prompt') {
          await typePrompt(step.text);
        } else if (step.kind === 'output') {
          await showOutputLines(step.lines);
        } else {
          setCommitted(prev => [...prev, { text: '', type: 'blank' }]);
          await delay(300);
        }
      }
      if (!cancelled) setDone(true);
    }

    run();
    return () => {
      cancelled = true;
      if (cleanupRef.current) clearTimeout(cleanupRef.current);
    };
  }, []);

  // Easter egg: capture keystrokes when focused
  function handleHelpKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      const val = helpInput.trim().toLowerCase();
      if (val === 'help') {
        setCommitted(prev => [
          ...prev,
          { text: 'brian@cb:~$ help', type: 'prompt' },
          { text: 'Available: home | skills | projects | xp | contact', type: 'output' },
          { text: '', type: 'blank' },
        ]);
      } else {
        const pageMap: Record<string, PageId> = {
          home: 'home', skills: 'skills', projects: 'projects', xp: 'xp', contact: 'contact',
        };
        if (pageMap[val]) {
          setCommitted(prev => [...prev, { text: `brian@cb:~$ ${val}`, type: 'prompt' }]);
          navigateTo(pageMap[val]);
        } else if (val) {
          setCommitted(prev => [
            ...prev,
            { text: `brian@cb:~$ ${val}`, type: 'prompt' },
            { text: `command not found: ${val}. Type "help" for available pages.`, type: 'output' },
          ]);
        }
      }
      setHelpInput('');
    }
  }

  function lineColor(line: TermLine): string {
    if (line.type === 'prompt') return 'var(--pl)';
    return 'rgba(255,255,255,0.7)';
  }

  return (
    <div
      onClick={() => { setFocused(true); inputRef.current?.focus(); }}
      style={{
        background: '#0a0b1a',
        border: '0.5px solid rgba(255,255,255,0.08)',
        borderRadius: 12,
        overflow: 'hidden',
        fontFamily: 'var(--mono)',
        fontSize: 12,
        lineHeight: 1.7,
        cursor: 'text',
        outline: focused ? '1px solid rgba(124,111,245,0.3)' : 'none',
        outlineOffset: 2,
      }}
    >
      {/* Title bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '10px 14px',
        borderBottom: '0.5px solid rgba(255,255,255,0.06)',
        background: 'rgba(255,255,255,0.02)',
      }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57', display: 'inline-block' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e', display: 'inline-block' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28ca42', display: 'inline-block' }} />
        <span style={{ marginLeft: 8, color: 'var(--muted)', fontSize: 11 }}>brian@creativebrain:~</span>
      </div>

      {/* Terminal body */}
      <div
        ref={bodyRef}
        style={{
          padding: '14px 16px',
          minHeight: 180,
          maxHeight: 220,
          overflowY: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        {committed.map((line, i) => (
          <div key={i} style={{ color: lineColor(line), whiteSpace: 'pre' }}>
            {line.text}
          </div>
        ))}

        {/* Currently typing line */}
        {typing && (
          <div style={{ color: 'var(--pl)', whiteSpace: 'pre' }}>{typing}</div>
        )}

        {/* Final prompt with cursor */}
        {done && (
          <div style={{ color: 'var(--pl)', display: 'flex', alignItems: 'center' }}>
            <span>brian@cb:~$ </span>
            {focused
              ? <span style={{ position: 'relative' }}>
                  <span style={{ opacity: 0 }}>{helpInput || ' '}</span>
                  <span style={{ position: 'absolute', left: 0, top: 0, color: 'var(--teal)' }}>{helpInput}</span>
                </span>
              : null}
            <span style={{
              display: 'inline-block',
              width: 7,
              height: 13,
              background: showCursor ? 'var(--teal)' : 'transparent',
              marginLeft: focused ? 0 : 0,
              verticalAlign: 'middle',
              transition: 'background 0.05s',
            }} />
          </div>
        )}

        {/* Hidden input for easter egg capture */}
        <input
          ref={inputRef}
          value={helpInput}
          onChange={e => setHelpInput(e.target.value)}
          onKeyDown={handleHelpKeyDown}
          onBlur={() => setFocused(false)}
          style={{
            position: 'absolute',
            opacity: 0,
            pointerEvents: 'none',
            width: 0,
            height: 0,
          }}
          aria-label="Terminal input"
        />
      </div>
    </div>
  );
}
