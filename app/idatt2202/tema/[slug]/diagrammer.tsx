// Figurer til temasidene, i samme stil som OSPP-figurene forelesningene bygger på.
// Innholdet følger content/idatt2202/temaer.ts; tabeller og tidslinjer kommer fra figurdata.ts og er verifisert.
import { ArrowLeftRight, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { B, Etikett, Hoyre, Kol, Ned, Opp, S, type Diagram, type Variant } from "@/app/Figur";
import {
  JOBBER_2023,
  JOBBER_OVING,
  SIDEREFS,
  gantt2023,
  ganttOving,
  sidetabell,
  snitt,
  type Gantt,
} from "@/content/idatt2202/figurdata";

const M = ({ children }: { children: ReactNode }) => <code className="font-mono text-[0.8rem]">{children}</code>;

/** Én rad i et minnekart: bredden følger antall bits/bytes. */
function Felt({ deler }: { deler: [ReactNode, number, Variant?][] }) {
  return (
    <div className="flex gap-1">
      {deler.map(([t, vekt, v], i) => (
        <div key={i} className="min-w-0" style={{ flex: vekt }}>
          <B v={v} className="h-full">
            {t}
          </B>
        </div>
      ))}
    </div>
  );
}

const jobbfarge: Record<string, Variant> = { A: "a", B: "g", C: "r", D: "s" };

function Tidslinjer({ liste, jobber }: { liste: Gantt[]; jobber: [string, number][] }) {
  return (
    <div className="space-y-4">
      {liste.map((g) => {
        const s = snitt(g, jobber);
        return (
          <div key={g.navn} className="space-y-1">
            <p className="text-sm font-medium">{g.navn}</p>
            <div className="flex">
              {g.segmenter.map(([j, fra, til]) => (
                <div key={fra} className="min-w-0" style={{ flex: til - fra }}>
                  <B v={jobbfarge[j]} className="rounded-none px-0 py-1.5">
                    {j}
                  </B>
                  <p className="text-right font-mono text-[0.65rem] text-zinc-500">{til}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Average turnaround {s.turnaround} · first run {s.respons} · wait {s.vent}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function Sidetabell({ refs, n, pol }: { refs: string; n: number; pol: "FIFO" | "LRU" | "MIN" }) {
  const steg = sidetabell(refs, n, pol);
  return (
    <div className="space-y-1">
      <p className="text-sm font-medium">
        {pol}: {steg.filter((s) => s.feil).length} faults
      </p>
      <div className="overflow-x-auto">
        <table className="border-collapse font-mono text-xs">
          <tbody>
            <tr>
              <th className="pr-2 text-left font-sans font-normal text-zinc-500">Ref</th>
              {steg.map((s, i) => (
                <th key={i} className="w-7 border-b border-zinc-300 pb-1 dark:border-zinc-700">
                  {s.side}
                </th>
              ))}
            </tr>
            {Array.from({ length: n }, (_, f) => (
              <tr key={f}>
                <td className="pr-2 font-sans text-zinc-500">Frame {f + 1}</td>
                {steg.map((s, i) => (
                  <td
                    key={i}
                    className={`h-6 text-center ${s.feil && s.rammer[f] === s.side ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : ""}`}
                  >
                    {s.rammer[f] ?? ""}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="pr-2 font-sans text-zinc-500">Fault / out</td>
              {steg.map((s, i) => (
                <td key={i} className="border-t border-zinc-300 pt-1 text-center text-rose-600 dark:border-zinc-700 dark:text-rose-400">
                  {s.feil ? (s.ut ? `−${s.ut}` : "F") : ""}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const diagrammer: Record<string, Diagram[]> = {
  // ───────────── 1 Kernel and processes ─────────────
  intro: [
    {
      tittel: "The OS between applications and hardware",
      tekst: "The kernel is the only software that runs with full hardware privileges. Applications reach the hardware only through it.",
      figur: (
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2">
            <B>App 1</B>
            <B>App 2</B>
            <B>App 3</B>
          </div>
          <B v="s">
            Libraries and system services <S>Glue: shared code and UI widgets</S>
          </B>
          <p className="text-center text-xs text-zinc-500">─── system calls · user mode above, kernel mode below ───</p>
          <B v="a">
            Operating system kernel
            <S>Referee: allocate, isolate, communicate · Illusionist: virtual processors, memory, reliable storage</S>
          </B>
          <B>
            Hardware <S>processors, memory, disks, network</S>
          </B>
        </div>
      ),
    },
  ],
  kernel: [
    {
      tittel: "Switching between user and kernel mode",
      tekst:
        "Three ways in, four ways out. Interrupts are asynchronous (they come from outside the program). Exceptions and system calls are synchronous traps caused by the running instruction.",
      figur: (
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <B className="py-6">
            User mode
            <S>limited privileges</S>
          </B>
          <div className="flex flex-col gap-3 text-xs">
            <div className="space-y-1 rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
              <p className="flex items-center gap-1 font-medium">
                to kernel <Hoyre />
              </p>
              <p>Interrupt (timer, I/O) · async</p>
              <p>Exception (fault, illegal instr.) · sync</p>
              <p>System call (trap) · sync</p>
            </div>
            <div className="space-y-1 rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
              <p className="flex items-center gap-1 font-medium">
                <Hoyre /> <span className="-order-1">to user</span>
              </p>
              <p>New process / thread start</p>
              <p>Return from interrupt, exception, syscall</p>
              <p>Context switch · Upcall (signal)</p>
            </div>
          </div>
          <B v="a" className="py-6">
            Kernel mode
            <S>full hardware privileges</S>
          </B>
        </div>
      ),
    },
    {
      tittel: "Taking an interrupt (x86)",
      tekst:
        "The hardware looks up the handler in the interrupt vector and saves the user state on the per-processor interrupt stack, in kernel memory. The handler then pushes the remaining registers, including its own stack pointer: that is why the stack pointer appears twice. The atomic return (iret) pops the hardware part and switches back to user mode.",
      figur: (
        <div className="grid gap-4 sm:grid-cols-2">
          <Kol>
            <Etikett>Interrupt vector (set up by kernel)</Etikett>
            <B>0: divide by zero → handleDivZero</B>
            <B>14: page fault → handlePageFault</B>
            <B>32: timer → handleTimer</B>
            <B>128 (Linux): system call → handleSyscall</B>
          </Kol>
          <Kol>
            <Etikett>Interrupt stack, growing down</Etikett>
            <B v="s">
              user SS : ESP <S>user stack pointer · pushed by hardware</S>
            </B>
            <B v="s">
              EFLAGS <S>pushed by hardware</S>
            </B>
            <B v="s">
              CS : EIP <S>where to resume · pushed by hardware</S>
            </B>
            <B v="s">
              error code <S>some exceptions only</S>
            </B>
            <B v="a">
              all registers, incl. ESP <S>pushed by the handler (pushad): the kernel SP</S>
            </B>
          </Kol>
        </div>
      ),
    },
    {
      tittel: "A system call through stubs",
      tekst:
        "The user stub puts the arguments in registers and traps. The kernel stub never trusts user memory: it copies the arguments in, validates them, calls the real handler, and copies results back.",
      figur: (
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          <Etikett>User program</Etikett>
          <Etikett>Kernel</Etikett>
          <B>
            main() <S>calls open(path, flags)</S>
          </B>
          <span />
          <B>
            User stub open() <S>arguments in registers · trap</S>
          </B>
          <B v="a">
            Kernel stub <S>copy path into kernel memory · validate (EFAULT, EINVAL …)</S>
          </B>
          <span />
          <B v="a">
            open handler <S>does the work</S>
          </B>
          <B>
            back in user stub <S>returns fd or −1 with errno</S>
          </B>
          <B v="a">
            Kernel stub <S>copy result back · return from trap</S>
          </B>
        </div>
      ),
    },
  ],
  "process-api": [
    {
      tittel: "A process's address space: stack and heap",
      tekst:
        "The stack holds local variables and return addresses and grows down with each call. The heap holds memory from malloc and grows up. Two runs of the same program share the code, but get their own data, heap and stack (2024 Q5).",
      figur: (
        <div className="grid gap-4 sm:grid-cols-[3fr_2fr]">
          <Kol>
            <p className="text-right font-mono text-xs text-zinc-500">high addresses</p>
            <B v="a">
              Stack <S>local variables, arguments, return addresses · one frame per call</S>
            </B>
            <Ned />
            <B v="s" className="py-5">
              free space <S>stack grows down, heap grows up</S>
            </B>
            <Opp />
            <B v="g">
              Heap <S>dynamic memory from malloc, freed with free</S>
            </B>
            <B>
              Data <S>global and static variables</S>
            </B>
            <B>
              Code (text) <S>the program&apos;s instructions · read-only, shared</S>
            </B>
            <p className="text-right font-mono text-xs text-zinc-500">low addresses</p>
          </Kol>
          <div className="space-y-3 text-sm">
            <Etikett>Where does it go?</Etikett>
            <p>
              <M>int count;</M> at file level → <strong>data</strong>
            </p>
            <p>
              <M>{"void f(void) { int a; }"}</M> → <strong>stack</strong>, gone when f returns
            </p>
            <p>
              <M>void *mem = malloc(256);</M> → the 256 bytes on the <strong>heap</strong>, the pointer mem itself on the stack
            </p>
            <p>
              <M>int main(void) {"{…}"}</M> → <strong>code</strong>
            </p>
          </div>
        </div>
      ),
    },
    {
      tittel: "fork, exec and wait",
      tekst:
        "After fork both processes run from the same point; only the return value differs. exec replaces the child's program and does not return on success. The parent blocks in wait until the child exits. The order of output between parent and child before wait is up to the scheduler.",
      figur: (
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          <B v="a" className="col-span-2">
            pid = fork() <S>copies the address space (copy-on-write), open files and registers</S>
          </B>
          <Etikett>Parent</Etikett>
          <Etikett>Child</Etikett>
          <B>
            fork returns child&apos;s pid <S>e.g. 4712</S>
          </B>
          <B>fork returns 0</B>
          <B>
            wait(NULL) <S>blocks …</S>
          </B>
          <B>
            execvp(&quot;ls&quot;, args) <S>new program, same pid</S>
          </B>
          <B v="s">… waiting</B>
          <B>
            ls runs, then exit(0) <S>zombie until reaped</S>
          </B>
          <B v="g">
            wait returns 4712 <S>exit status collected</S>
          </B>
          <span />
        </div>
      ),
    },
    {
      tittel: "n forks in a row give 2ⁿ processes",
      tekst: "for (i = 0; i < 2; i++) fork(); Every process that exists when fork runs makes one copy, so the count doubles each round: 4 processes, the original included.",
      figur: (
        <div className="space-y-2">
          <B v="a" className="mx-auto w-fit">
            P (original)
          </B>
          <p className="text-center text-xs text-zinc-500">i = 0: P forks</p>
          <div className="grid grid-cols-2 gap-2">
            <B>P</B>
            <B>C1</B>
          </div>
          <p className="text-center text-xs text-zinc-500">i = 1: both fork</p>
          <div className="grid grid-cols-4 gap-2">
            <B>P</B>
            <B>C2</B>
            <B>C1</B>
            <B>C3</B>
          </div>
        </div>
      ),
    },
    {
      tittel: "How a shell runs ls | wc",
      tekst:
        "The shell calls pipe, then forks twice. Each child uses dup2 to put one pipe end on stdin or stdout, closes the other descriptors, and execs. wc gets EOF only when every write end is closed, so close the ones you do not use.",
      figur: (
        <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          <B className="flex-1">
            ls <S>dup2(fd[1], 1): stdout → pipe</S>
          </B>
          <Hoyre />
          <B v="a" className="flex-1">
            Pipe (kernel buffer) <S>write end fd[1] → read end fd[0]</S>
          </B>
          <Hoyre />
          <B className="flex-1">
            wc <S>dup2(fd[0], 0): stdin ← pipe</S>
          </B>
        </div>
      ),
    },
  ],

  // ───────────── 2 Concurrency ─────────────
  threads: [
    {
      tittel: "Shared and private state in a multithreaded process",
      tekst:
        "Threads share everything in the process except their stacks and registers. That is why threads are cheap to create, and why a global changed in one thread is seen by the others.",
      figur: (
        <div className="space-y-2">
          <Etikett>Shared by all threads</Etikett>
          <div className="grid grid-cols-3 gap-2">
            <B>Code</B>
            <B>Globals</B>
            <B v="g">Heap</B>
          </div>
          <Etikett>Per thread</Etikett>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((n) => (
              <Kol key={n}>
                <B v="a">
                  TCB {n} <S>saved registers, SP, PC, state</S>
                </B>
                <B>Stack {n}</B>
              </Kol>
            ))}
          </div>
        </div>
      ),
    },
    {
      tittel: "Thread life cycle",
      tekst:
        "The scheduler moves threads between Ready and Running. A thread that must wait (join, lock, I/O) goes to a waiting list and becomes Ready again when the event happens; it never goes straight back to Running.",
      figur: (
        <div className="space-y-3">
          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-1.5">
            <B>Init</B>
            <Hoyre />
            <B v="g">Ready</B>
            <ArrowLeftRight className="size-4 text-zinc-400" aria-hidden />
            <B v="a">Running</B>
            <Hoyre />
            <B>Finished</B>
            <span />
            <span />
            <Opp />
            <span />
            <Ned />
            <span />
            <span />
            <span />
            <span />
            <B v="s" className="col-span-3">
              Waiting <S>on a lock, condition variable, join or I/O</S>
            </B>
          </div>
          <ul className="space-y-0.5 text-xs text-zinc-600 dark:text-zinc-400">
            <li>Init → Ready: thread_create puts the new thread on the ready list</li>
            <li>Ready ⇄ Running: the scheduler picks it · yield or a timer interrupt puts it back</li>
            <li>Running → Waiting: it must wait for an event · Waiting → Ready: the event occurs</li>
            <li>Running → Finished: thread_exit; the TCB stays until someone joins</li>
          </ul>
        </div>
      ),
    },
    {
      tittel: "Fork/join: only create and join give an order",
      tekst: "Between create and join the two threads run in any order and at any speed. main returning early kills the threads that are still running.",
      figur: (
        <div className="grid grid-cols-3 gap-2 text-sm">
          <Etikett>main</Etikett>
          <Etikett>Thread 1</Etikett>
          <Etikett>Thread 2</Etikett>
          <B v="a" className="col-span-3">
            pthread_create(&amp;t1, …) · pthread_create(&amp;t2, …)
          </B>
          <B v="s">may run too</B>
          <B>
            work <S>prints in any order</S>
          </B>
          <B>
            work <S>prints in any order</S>
          </B>
          <B v="a" className="col-span-3">
            pthread_join(t1, &amp;r1) · pthread_join(t2, &amp;r2) <S>both done; results available</S>
          </B>
        </div>
      ),
    },
  ],
  synchronisation: [
    {
      tittel: "A race: counter++ loses an update",
      tekst: "counter++ is a load, an add and a store. If both threads load before either stores, one increment is lost: two increments, but the counter only goes from 0 to 1.",
      figur: (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="py-1 pr-3 font-medium">Thread 1</th>
                <th className="py-1 pr-3 font-medium">Thread 2</th>
                <th className="py-1 font-medium">counter in memory</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 font-mono dark:divide-zinc-800">
              <tr><td className="py-1 pr-3">r1 = counter (0)</td><td /><td>0</td></tr>
              <tr><td /><td className="py-1 pr-3">r2 = counter (0)</td><td>0</td></tr>
              <tr><td className="py-1 pr-3">r1 = r1 + 1</td><td /><td>0</td></tr>
              <tr><td className="py-1 pr-3">counter = r1</td><td /><td>1</td></tr>
              <tr><td /><td className="py-1 pr-3">r2 = r2 + 1</td><td>1</td></tr>
              <tr className="text-rose-600 dark:text-rose-400"><td /><td className="py-1 pr-3">counter = r2</td><td>1, should be 2</td></tr>
            </tbody>
          </table>
        </div>
      ),
    },
    {
      tittel: "Waiting on a condition variable (Mesa)",
      tekst:
        "wait releases the lock and sleeps in one atomic step, so no signal can slip in between. When woken the thread only goes on the ready list; by the time it holds the lock again the condition may be false, so it rechecks in a while loop.",
      figur: (
        <div className="mx-auto max-w-md space-y-2">
          <B>lock(&amp;m)</B>
          <Ned />
          <B v="a">
            while (!ready) <S>check the condition with the lock held</S>
          </B>
          <div className="grid grid-cols-2 gap-2">
            <Kol>
              <p className="text-center text-xs text-zinc-500">false</p>
              <B v="s">
                cond_wait(&amp;c, &amp;m) <S>atomically: release m and sleep</S>
              </B>
              <B v="s">
                woken by signal <S>→ ready list → reacquire m</S>
              </B>
              <p className="flex items-center justify-center gap-1 text-xs text-zinc-500">
                <RotateCcw className="size-3.5" aria-hidden /> check again
              </p>
            </Kol>
            <Kol>
              <p className="text-center text-xs text-zinc-500">true</p>
              <B v="g">
                use the shared state <S>condition holds, lock held</S>
              </B>
              <B>unlock(&amp;m)</B>
            </Kol>
          </div>
        </div>
      ),
    },
    {
      tittel: "Bounded buffer with semaphores",
      tekst:
        "fullSlots counts items, emptySlots counts free places, mutex protects the buffer itself. Take the counting semaphore before the mutex: a producer that sleeps on a full buffer while holding the mutex would block every consumer, a deadlock.",
      figur: (
        <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <Kol>
            <Etikett>Producer</Etikett>
            <B>P(emptySlots)</B>
            <B>P(mutex)</B>
            <B v="a">put item</B>
            <B>V(mutex)</B>
            <B>V(fullSlots)</B>
          </Kol>
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="flex gap-1">
              {["x", "x", "x", "", ""].map((x, i) => (
                <div key={i} className={`size-7 rounded border text-center text-sm leading-7 ${x ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900" : "border-dashed border-zinc-400"}`}>
                  {x}
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-zinc-500">
              MAX = 5 · start: mutex = 1, emptySlots = MAX, fullSlots = 0
            </p>
          </div>
          <Kol>
            <Etikett>Consumer</Etikett>
            <B>P(fullSlots)</B>
            <B>P(mutex)</B>
            <B v="a">get item</B>
            <B>V(mutex)</B>
            <B>V(emptySlots)</B>
          </Kol>
        </div>
      ),
    },
  ],
  "multi-object": [
    {
      tittel: "Deadlock: a cycle of waiting",
      tekst:
        "All four conditions hold: each lock has one holder, locks are not taken away, each thread waits while holding one, and the waits form a cycle. Lock ordering (always A before B) breaks the cycle.",
      figur: (
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-sm">
          <B v="a">Thread 1</B>
          <span className="text-center text-xs text-zinc-500">holds →</span>
          <B>Lock A</B>
          <span className="text-center text-xs text-zinc-500">↑ waits for</span>
          <span />
          <span className="text-center text-xs text-zinc-500">↓ held by</span>
          <B>Lock B</B>
          <span className="text-center text-xs text-zinc-500">← holds</span>
          <B v="a">Thread 2</B>
          <span className="col-span-3 text-center text-xs text-rose-600 dark:text-rose-400">
            Thread 1 waits for B (held by 2) · Thread 2 waits for A (held by 1)
          </span>
        </div>
      ),
    },
    {
      tittel: "False sharing",
      tekst:
        "Coherence works on whole cache lines (typically 64 bytes). x and y are different variables, but they share a line, so each core's write invalidates the other core's copy and the line pings between the caches. Padding puts them in separate lines.",
      figur: (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <B>
              Core 0 <S>writes x again and again</S>
            </B>
            <B>
              Core 1 <S>writes y again and again</S>
            </B>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-16 shrink-0 text-xs text-zinc-500">one line</span>
            <div className="flex flex-1 gap-0.5 rounded-lg border border-rose-300 p-1 dark:border-rose-800">
              <B v="r" className="flex-1 px-1 py-1">x</B>
              <B v="r" className="flex-1 px-1 py-1">y</B>
              <B v="s" className="flex-[6] px-1 py-1">rest of the 64 bytes</B>
            </div>
          </div>
          <p className="flex items-center justify-center gap-1 text-xs text-rose-600 dark:text-rose-400">
            <ArrowLeftRight className="size-4" aria-hidden /> each write invalidates the other core&apos;s copy
          </p>
          <div className="flex items-center gap-2">
            <span className="w-16 shrink-0 text-xs text-zinc-500">padded</span>
            <div className="grid flex-1 grid-cols-2 gap-2">
              <div className="flex gap-0.5 rounded-lg border border-emerald-300 p-1 dark:border-emerald-800">
                <B v="g" className="flex-1 px-1 py-1">x</B>
                <B v="s" className="flex-[3] px-1 py-1">padding</B>
              </div>
              <div className="flex gap-0.5 rounded-lg border border-emerald-300 p-1 dark:border-emerald-800">
                <B v="g" className="flex-1 px-1 py-1">y</B>
                <B v="s" className="flex-[3] px-1 py-1">padding</B>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      tittel: "Read-copy-update",
      tekst: "Readers never lock. The single writer builds a new version, publishes it with one atomic pointer swap, and frees the old version only after a grace period, when no reader can still be using it.",
      figur: (
        <div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <B>
            Readers <S>follow the pointer, no lock</S>
          </B>
          <Hoyre />
          <B v="a">
            Writer (holds write lock) <S>copies and edits a new version</S>
          </B>
          <Hoyre />
          <B v="g">
            Publish: atomic pointer swap <S>old version freed after the grace period</S>
          </B>
        </div>
      ),
    },
  ],
  scheduling: [
    {
      tittel: "FIFO, SJF and round robin on the same jobs",
      tekst: "Scheduling exercise 1: A = 100, B = 10, C = 10, all arriving at t = 0. A long job first hurts FIFO. SJF is optimal for average turnaround. RR is close to SJF when job sizes vary.",
      figur: <Tidslinjer liste={ganttOving} jobber={JOBBER_OVING} />,
    },
    {
      tittel: "Exam 2023 Q17: round robin with two quanta",
      tekst:
        "A = 20, B = 1, C = 5, D = 2, all at t = 0. «First run» is response time in the exercise-sheet sense (arrival to first run). A job that finishes early gives up the CPU at once. Draw this line before you compute anything.",
      figur: <Tidslinjer liste={gantt2023} jobber={JOBBER_2023} />,
    },
    {
      tittel: "Multi-level feedback queue",
      tekst:
        "New tasks start at the top. A task that uses up its time slice drops one level; a task that gives up the CPU early (I/O-bound) stays high. Higher queues always run first. Interactive tasks get fast response, long CPU-bound tasks get long slices and little overhead.",
      figur: (
        <div className="space-y-2">
          {[
            ["Priority 1", "10 ms", "a"],
            ["Priority 2", "20 ms", "n"],
            ["Priority 3", "40 ms", "n"],
            ["Priority 4", "80 ms", "s"],
          ].map(([p, q, v], i) => (
            <div key={p} className="grid grid-cols-[6rem_1fr_5rem] items-center gap-2 text-sm" style={{ paddingLeft: `${i * 0.75}rem` }}>
              <span className="text-zinc-500">{p}</span>
              <B v={v as Variant} className="text-left">
                ▢ ▢ ▢ <S>round robin</S>
              </B>
              <span className="text-xs text-zinc-500">slice {q}</span>
            </div>
          ))}
          <p className="text-center text-xs text-zinc-500">new task → top queue · slice expires → one level down</p>
        </div>
      ),
    },
  ],

  // ───────────── 3 Memory ─────────────
  "address-translation": [
    {
      tittel: "Base and bounds",
      tekst: "One check and one addition per access. Isolation works, but each process needs one contiguous region, nothing can be shared, and stack and heap cannot grow independently.",
      figur: (
        <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          <B>Virtual address</B>
          <Hoyre />
          <B v="a">
            &lt; bound? <S>no → exception</S>
          </B>
          <Hoyre />
          <B v="a">+ base</B>
          <Hoyre />
          <B v="g">Physical address</B>
        </div>
      ),
    },
    {
      tittel: "Segmentation",
      tekst: "The top bits of the virtual address pick a segment; each segment has its own base, bound and permissions. Segments can be shared and grow, but variable-sized holes give external fragmentation.",
      figur: (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="py-1 pr-3 font-medium">Segment</th>
                <th className="py-1 pr-3 font-medium">Base</th>
                <th className="py-1 pr-3 font-medium">Bound</th>
                <th className="py-1 font-medium">Access</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 font-mono dark:divide-zinc-800">
              <tr><td className="py-1 pr-3 font-sans">Code</td><td>0x4000</td><td>0x700</td><td>read, execute</td></tr>
              <tr><td className="py-1 pr-3 font-sans">Data</td><td>0x0000</td><td>0x4ff</td><td>read, write</td></tr>
              <tr><td className="py-1 pr-3 font-sans">Heap</td><td>0x3000</td><td>0xfff</td><td>read, write</td></tr>
              <tr><td className="py-1 pr-3 font-sans">Stack</td><td>0x2000</td><td>0xfff</td><td>read, write</td></tr>
            </tbody>
          </table>
        </div>
      ),
    },
    {
      tittel: "Paging: VPN → PFN, offset unchanged",
      tekst: "Example with 4 KiB pages (12 offset bits, three hex digits). Only the page number is translated. With the valid bit 0 the access is a page fault instead.",
      figur: (
        <div className="space-y-2">
          <Etikett>Virtual address 0x3A7C</Etikett>
          <Felt deler={[[<>VPN <S>0x3</S></>, 1], [<>offset (12 bits) <S>0xA7C</S></>, 3]]} />
          <Ned />
          <div className="mx-auto w-full max-w-xs overflow-hidden rounded-lg border border-zinc-300 font-mono text-xs dark:border-zinc-700">
            <p className="bg-zinc-100 px-2 py-1 font-sans text-zinc-500 dark:bg-zinc-900">Page table (in RAM)</p>
            {[["0", "0x08", "1"], ["1", "—", "0"], ["2", "0x2C", "1"], ["3", "0x15", "1"]].map(([v, p, ok]) => (
              <div key={v} className={`grid grid-cols-3 px-2 py-0.5 ${v === "3" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : ""}`}>
                <span>VPN {v}</span>
                <span>PFN {p}</span>
                <span>valid {ok}</span>
              </div>
            ))}
          </div>
          <Ned />
          <Etikett>Physical address 0x15A7C</Etikett>
          <Felt deler={[[<>PFN <S>0x15</S></>, 1, "a"], [<>offset <S>0xA7C (copied)</S></>, 3]]} />
        </div>
      ),
    },
    {
      tittel: "Two-level page table",
      tekst:
        "Exam 2025 Q24 layout: 36-bit addresses, 16 KiB pages → 14 offset bits and 22 VPN bits, split 11 + 11, so each table has 2¹¹ = 2048 entries. Second-level tables for unused regions are never allocated.",
      figur: (
        <div className="space-y-2">
          <Felt deler={[["index 1 (11)", 11], ["index 2 (11)", 11], ["offset (14)", 14]]} />
          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
            <B v="a">
              Level-1 table <S>one per process · base in a register</S>
            </B>
            <Hoyre />
            <B>
              Level-2 table <S>only where memory is used</S>
            </B>
            <Hoyre />
            <B v="g">
              Frame <S>+ offset</S>
            </B>
          </div>
        </div>
      ),
    },
    {
      tittel: "Every access: TLB first",
      tekst: "Cost of a translation = TLB lookup + P(miss) × page table walk. A tagged TLB keeps entries from several processes, so it need not be flushed on a context switch.",
      figur: (
        <div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <B>Virtual address</B>
          <Hoyre />
          <Kol>
            <B v="a">TLB lookup</B>
            <p className="text-center text-xs text-zinc-500">hit → physical address at once</p>
          </Kol>
          <Hoyre />
          <Kol>
            <B>
              miss: walk the page table <S>in RAM; refill the TLB</S>
            </B>
            <B v="r">
              invalid: page fault <S>trap to the kernel</S>
            </B>
          </Kol>
        </div>
      ),
    },
  ],
  "caching-vm": [
    {
      tittel: "Handling a page fault",
      tekst: "The lecture's 13 steps. The faulting instruction is restarted, so to the program the fault is invisible apart from the time it takes.",
      figur: (
        <div className="grid gap-2 sm:grid-cols-3">
          <Kol>
            <Etikett>Hardware</Etikett>
            <B>1 TLB miss</B>
            <B>2 Page table walk</B>
            <B v="r">3 Page fault: page invalid</B>
            <B>4 Trap to kernel</B>
          </Kol>
          <Kol>
            <Etikett>Kernel</Etikett>
            <B>5 Virtual address → file + offset</B>
            <B v="a">
              6 Allocate a frame <S>evict a page if needed, write it back if dirty</S>
            </B>
            <B>7 Start disk read into the frame</B>
            <B v="s">8 Disk interrupt when DMA is done</B>
            <B>9 Mark page valid</B>
          </Kol>
          <Kol>
            <Etikett>Process again</Etikett>
            <B v="g">10 Resume at the faulting instruction</B>
            <B>11 TLB miss</B>
            <B>12 Page table walk</B>
            <B v="g">13 Execute the instruction</B>
          </Kol>
        </div>
      ),
    },
    {
      tittel: `Page replacement step by step: ${SIDEREFS.split("").join(" ")} with 3 frames`,
      tekst:
        "Exam 2025 Q25. Black = loaded on this reference, −X = X was evicted. FIFO evicts the oldest load, LRU the least recently used (look back), MIN the one used farthest in the future (look forward). Here LRU is worse than FIFO.",
      figur: (
        <div className="space-y-5">
          <Sidetabell refs={SIDEREFS} n={3} pol="FIFO" />
          <Sidetabell refs={SIDEREFS} n={3} pol="LRU" />
          <Sidetabell refs={SIDEREFS} n={3} pol="MIN" />
        </div>
      ),
    },
    {
      tittel: "Clock: an approximation of LRU",
      tekst: "On a fault the hand sweeps the frames. Use bit 1: clear it and move on (second chance). Use bit 0: not used since the last sweep, so evict it. Here A survives and B is replaced.",
      figur: (
        <div className="space-y-2">
          <div className="grid grid-cols-4 gap-2">
            {[
              ["A", "1 → 0", "n", "hand starts here"],
              ["B", "0", "r", "evicted"],
              ["C", "1", "n", ""],
              ["D", "1", "n", ""],
            ].map(([p, u, v, note]) => (
              <B key={p} v={v as Variant}>
                {p} <S>use {u}</S>
                {note && <S>{note}</S>}
              </B>
            ))}
          </div>
          <p className="flex items-center justify-center gap-1 text-xs text-zinc-500">
            <RotateCcw className="size-3.5" aria-hidden /> the hand wraps around from D to A
          </p>
        </div>
      ),
    },
    {
      tittel: "Copy-on-write after fork",
      tekst: "fork copies only the page table and marks every page read-only. The first write to a page traps; the kernel copies that one page and makes both copies writable. Pages that are never written are never copied.",
      figur: (
        <div className="grid gap-4 sm:grid-cols-2">
          <Kol>
            <Etikett>Right after fork</Etikett>
            <div className="grid grid-cols-2 gap-2">
              <B>Parent PT <S>all read-only</S></B>
              <B>Child PT <S>all read-only</S></B>
            </div>
            <Ned />
            <div className="grid grid-cols-3 gap-2">
              <B v="s">frame 1</B>
              <B v="s">frame 2</B>
              <B v="s">frame 3</B>
            </div>
            <p className="text-center text-xs text-zinc-500">shared by both</p>
          </Kol>
          <Kol>
            <Etikett>After the child writes page 2</Etikett>
            <div className="grid grid-cols-2 gap-2">
              <B>Parent PT</B>
              <B>Child PT</B>
            </div>
            <Ned />
            <div className="grid grid-cols-4 gap-2">
              <B v="s">frame 1</B>
              <B>frame 2</B>
              <B v="s">frame 3</B>
              <B v="g">
                copy of 2 <S>child only</S>
              </B>
            </div>
            <p className="text-center text-xs text-zinc-500">frames 1 and 3 still shared</p>
          </Kol>
        </div>
      ),
    },
  ],

  // ───────────── 4 Storage ─────────────
  storage: [
    {
      tittel: "Time for one disk access",
      tekst: "Storage exercise, block 18: seek 40, rotational wait 305, transfer 30 = 375 time units. Rotation often dominates, which is why the order of requests matters so much.",
      figur: (
        <div className="flex text-xs">
          {[
            ["seek 40", 40, "a"],
            ["rotational delay 305", 305, "s"],
            ["transfer 30", 30, "g"],
          ].map(([t, n, v]) => (
            <div key={t as string} className="min-w-0" style={{ flex: n as number }}>
              <B v={v as Variant} className="rounded-none px-1 text-xs">
                {t}
              </B>
            </div>
          ))}
        </div>
      ),
    },
    {
      tittel: "Hard and soft links",
      tekst: "A hard link is just another directory entry for the same inode; the file lives until the last name and the last open descriptor are gone. A soft link stores a path, and breaks if that path disappears.",
      figur: (
        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 text-sm">
          <B>
            notes.txt <S>directory entry</S>
          </B>
          <Hoyre />
          <B v="a" className="row-span-2 self-stretch content-center">
            inode 812 <S>metadata, link count 2</S>
          </B>
          <Hoyre />
          <B v="g" className="row-span-2 self-stretch content-center">
            data blocks
          </B>
          <B>
            copy.txt <S>hard link</S>
          </B>
          <Hoyre />
          <span />
          <B v="s">
            short <S>soft link → «notes.txt»</S>
          </B>
          <span className="text-xs text-zinc-500">via name</span>
          <span />
          <span />
          <span />
        </div>
      ),
    },
  ],
  "file-systems": [
    {
      tittel: "From name to data",
      tekst: "Directories are files that map names to file numbers (inodes, MFT records). The metadata says where the data blocks are. A free map says which blocks are unused.",
      figur: (
        <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          <B>
            /home/a.txt <S>path name</S>
          </B>
          <Hoyre />
          <B>
            Directory lookup <S>one directory per path component</S>
          </B>
          <Hoyre />
          <B v="a">
            File number <S>inode / MFT record: metadata</S>
          </B>
          <Hoyre />
          <B v="g">Data blocks</B>
        </div>
      ),
    },
    {
      tittel: "FAT: a linked list in a table",
      tekst: "The directory entry gives the first block; each FAT entry gives the next block of the same file. Reading block n means following n links. Free blocks are the entries that are 0.",
      figur: (
        <div className="space-y-3">
          <B className="mx-auto w-fit">
            Directory: a.txt → first block 9
          </B>
          <div className="overflow-x-auto">
            <div className="flex gap-1 font-mono text-xs">
              {[
                [3, "0"],
                [4, "EOF"],
                [5, "0"],
                [9, "12"],
                [10, "0"],
                [12, "4"],
              ].map(([i, v]) => (
                <div key={i} className="w-14 shrink-0">
                  <p className="text-center text-zinc-500">[{i}]</p>
                  <B v={v === "0" ? "s" : "a"} className="px-1 py-1 font-mono text-xs">
                    {v}
                  </B>
                </div>
              ))}
            </div>
          </div>
          <p className="text-center text-sm">
            a.txt = block 9 <Hoyre /> 12 <Hoyre /> 4 <Hoyre /> EOF
          </p>
          <p className="text-center text-xs text-zinc-500">Max volume = 2^(entry bits) × block size: 2²⁸ × 4 KB = 1 TB (2023 Q18)</p>
        </div>
      ),
    },
    {
      tittel: "FFS inode: an asymmetric tree",
      tekst: "With 4 KB blocks and 4-byte pointers an indirect block holds 1024 pointers. Small files need only the direct pointers; each level of indirection multiplies the reach by 1024.",
      figur: (
        <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
          <B v="a" className="self-start">
            Inode
            <S>owner, group, permissions, times, size</S>
            <S>no file name, no parent directory</S>
          </B>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <B className="flex-1">12 direct pointers</B>
              <Hoyre />
              <B v="g" className="flex-1">
                12 data blocks <S>48 KB</S>
              </B>
            </div>
            <div className="flex items-center gap-2">
              <B className="flex-1">indirect</B>
              <Hoyre />
              <B v="s" className="flex-1">1024 pointers</B>
              <Hoyre />
              <B v="g" className="flex-1">
                data <S>4 MB</S>
              </B>
            </div>
            <div className="flex items-center gap-2">
              <B className="flex-1">doubly indirect</B>
              <Hoyre />
              <B v="s" className="flex-1">1024 × 1024</B>
              <Hoyre />
              <B v="g" className="flex-1">
                data <S>4 GB</S>
              </B>
            </div>
            <div className="flex items-center gap-2">
              <B className="flex-1">triply indirect</B>
              <Hoyre />
              <B v="s" className="flex-1">1024³</B>
              <Hoyre />
              <B v="g" className="flex-1">
                data <S>4 TB</S>
              </B>
            </div>
          </div>
        </div>
      ),
    },
    {
      tittel: "FAT, FFS and NTFS compared",
      tekst: "The lecture's comparison. Use it as the skeleton for «compare» and «which would you choose» questions.",
      figur: (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="py-1 pr-3 font-medium" />
                <th className="py-1 pr-3 font-medium">FAT</th>
                <th className="py-1 pr-3 font-medium">FFS</th>
                <th className="py-1 font-medium">NTFS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              <tr><td className="py-1.5 pr-3 font-medium">Index structure</td><td className="pr-3">linked list</td><td className="pr-3">fixed, asymmetric tree</td><td>dynamic tree</td></tr>
              <tr><td className="py-1.5 pr-3 font-medium">Granularity</td><td className="pr-3">block</td><td className="pr-3">block</td><td>extent</td></tr>
              <tr><td className="py-1.5 pr-3 font-medium">Free space</td><td className="pr-3">FAT array</td><td className="pr-3">bitmap</td><td>bitmap in a file</td></tr>
              <tr><td className="py-1.5 pr-3 font-medium">Locality</td><td className="pr-3">defragmentation</td><td className="pr-3">block groups, reserve space</td><td>extents, best fit</td></tr>
            </tbody>
          </table>
        </div>
      ),
    },
  ],

  // ───────────── 5 Security ─────────────
  security: [
    {
      tittel: "Stack buffer overflow",
      tekst:
        "A stack frame, higher addresses at the top. gets writes upward from buf with no limit, over the other locals, the saved frame pointer and the return address. When the function returns, it jumps wherever the attacker wrote. A canary sits in front of the return address and is checked before return.",
      figur: (
        <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
          <Kol>
            <p className="text-right font-mono text-xs text-zinc-500">higher addresses · caller&apos;s frame</p>
            <B v="r">
              return address <S>overwritten → attacker&apos;s code, system() or ROP gadgets</S>
            </B>
            <B v="r">saved frame pointer</B>
            <B v="s">
              canary <S>with -fstack-protector: changed value → «stack smashing detected»</S>
            </B>
            <B v="r">other locals (a, b)</B>
            <B v="a">
              char buf[10] <S>gets(buf) starts writing here</S>
            </B>
            <p className="text-right font-mono text-xs text-zinc-500">lower addresses · stack grows down</p>
          </Kol>
          <div className="flex flex-col items-center justify-center gap-1 text-center text-xs text-rose-600 dark:text-rose-400">
            <Opp />
            input longer than 10 bytes keeps writing upward
          </div>
        </div>
      ),
    },
    {
      tittel: "Public-key encryption: secrecy or signature",
      tekst: "Each principal has a key pair. Which key you encrypt with decides what you get: the receiver's public key gives secrecy, your own private key gives authenticity, but anyone can read it.",
      figur: (
        <div className="grid gap-4 sm:grid-cols-2">
          <Kol>
            <Etikett>Secrecy: Alice → Bob</Etikett>
            <B>message</B>
            <Ned />
            <B v="a">encrypt with Bob&apos;s public key</B>
            <Ned />
            <B v="g">
              only Bob&apos;s private key decrypts
            </B>
          </Kol>
          <Kol>
            <Etikett>Signature: from Alice</Etikett>
            <B>message (or its digest)</B>
            <Ned />
            <B v="a">encrypt with Alice&apos;s private key</B>
            <Ned />
            <B v="g">
              anyone verifies with Alice&apos;s public key
            </B>
          </Kol>
        </div>
      ),
    },
    {
      tittel: "Storing passwords with a salt",
      tekst: "The system stores the salt and the hash, never the password. At login it hashes the typed password with the stored salt and compares. A random salt per user makes precomputed tables (rainbow tables) useless and hides that two users chose the same password.",
      figur: (
        <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          <B>
            password <S>«hunter2»</S>
          </B>
          <span className="self-center text-zinc-400">+</span>
          <B v="s">
            random salt <S>«x9Qa»</S>
          </B>
          <Hoyre />
          <B v="a">hash()</B>
          <Hoyre />
          <B v="g">
            stored: user, salt, hash <S>/etc/shadow</S>
          </B>
        </div>
      ),
    },
    {
      tittel: "Access control matrix",
      tekst: "Store it by column and you get an access control list per object (Unix permissions, NTFS ACLs). Store it by row and you get the capabilities each principal holds.",
      figur: (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="py-1 pr-3 font-medium" />
                <th className="py-1 pr-3 font-medium">grades.txt</th>
                <th className="py-1 pr-3 font-medium">/usr/bin/passwd</th>
                <th className="py-1 font-medium">/etc/shadow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              <tr><td className="py-1.5 pr-3 font-medium">alice</td><td className="pr-3">read, write</td><td className="pr-3">execute</td><td>—</td></tr>
              <tr><td className="py-1.5 pr-3 font-medium">bob</td><td className="pr-3">read</td><td className="pr-3">execute</td><td>—</td></tr>
              <tr><td className="py-1.5 pr-3 font-medium">root</td><td className="pr-3">read, write</td><td className="pr-3">read, write, execute</td><td>read, write</td></tr>
            </tbody>
          </table>
          <p className="mt-2 text-xs text-zinc-500">
            passwd is setuid root: alice runs it with root&apos;s rights, so it can update /etc/shadow for her, and only in the way the program allows.
          </p>
        </div>
      ),
    },
  ],
};
