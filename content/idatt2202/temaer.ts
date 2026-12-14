// Øvingsguide per tema for IDATT2202. Innholdet er på engelsk fordi forelesninger, øvinger og eksamen er det.
// Kilder: forelesningsslidene (pensum/IDATT2202/forelesninger, bygger på Anderson & Dahlin, OSPP), in-class-øvingene
// fra høsten 2026, eksamenene 2023H, 2024H og 2025H med løsningsforslag, og for sikkerhet Hailperin rev. 1.2 (CC BY-SA 3.0).
// Riktige flervalgssvar fra eksamenene er lest av de grønne hakene i løsnings-PDF-ene.
// Man-seksjoner er sjekket mot Debians manpages-dev (Linux man-pages).

export type Del = { nr: number; tittel: string };

export const deler: Del[] = [
  { nr: 1, tittel: "Kernel and processes" },
  { nr: 2, tittel: "Concurrency" },
  { nr: 3, tittel: "Memory" },
  { nr: 4, tittel: "Storage" },
  { nr: 5, tittel: "Security" },
];

export type Tema = {
  slug: string;
  del: number;
  tittel: string;
  /** 1–5: hvor mye temaet har teller på eksamen 2023H–2025H. Styrer eksamensmodus. */
  vekt: number;
  forelesning: string;
  /** Kapittel i kursboka (Anderson & Dahlin, OSPP), fra øvingsarkene. */
  ospp: string;
  /** Hailperin-sider (trykt side). Bare for sikkerhet. */
  hailperin?: { side: number; kapittel: string }[];
  kjerne: string;
  /** Kjernen i korte punkter, vist over kjerne-teksten. */
  stikkord?: string[];
  begreper: [string, string][];
  feller: string[];
  /** [funksjon(man-seksjon), hva den gjør] */
  funksjoner?: [string, string][];
  kode?: { tittel: string; kode: string };
  /** [kilde, oppgave] */
  eksamen: [string, string][];
  svar: string;
};

export const HAILPERIN_URL = "https://archive.org/download/osm-rev1.2/osm-rev1.2.pdf";
// PDF-side = trykt side + 20 (forsats og innholdsfortegnelse).
export const hailperinLenke = (side: number) => `${HAILPERIN_URL}#page=${side + 20}`;

export const temaer: Tema[] = [
  // ───────────── 1 Kernel and processes ─────────────
  {
    slug: "intro",
    del: 1,
    tittel: "What an OS is, and its challenges",
    vekt: 2,
    forelesning: "Lecture 1: Introduction to operating systems",
    ospp: "OSPP ch. 1",
    kjerne:
      "An operating system is software to manage a computer's resources for its users and applications. The lecture gives it three roles: 1) Referee: resource allocation among users and applications, isolation of users and applications from each other, and communication between them. 2) Illusionist: each application appears to have the entire machine to itself, with an infinite number of processors, (near) infinite memory, reliable storage and reliable network transport. 3) Glue: libraries, user interface widgets and other common services. Providing the illusion of resources that may not be physically present is what the course calls virtualisation. The challenges an OS must meet are reliability, availability, security, privacy, portability and performance.",
    stikkord: [
      "OS = software that manages the computer's resources for users and applications",
      "Three roles: referee (allocate, isolate, communicate) · illusionist (virtualisation) · glue (common services)",
      "Virtualisation = the illusion of resources that may not be physically present",
      "Six challenges: reliability, availability, security, privacy, portability, performance",
      "Availability ↑ when MTTF ↑ or MTTR ↓",
    ],
    begreper: [
      ["Referee", "Allocates resources, isolates users and applications from each other, and lets them communicate."],
      ["Illusionist", "Gives each application the illusion of having the whole machine: infinite processors, near-infinite memory, reliable storage and network."],
      ["Glue", "Common services such as libraries and user interface widgets."],
      ["Virtualisation", "Providing the illusion of resources that may not be physically present (2024 Q2)."],
      ["Isolation", "An error in one application should not disrupt other applications (2023 Q1)."],
      ["Reliability", "Does the system do what it was designed to do?"],
      ["Availability", "What portion of the time is the system working? Measured with mean time to failure (MTTF) and mean time to repair (MTTR)."],
      ["Security / privacy", "Security: can the system be compromised by an attacker? Privacy: data is accessible only to authorised users."],
      ["Portability", "For programs: an application programming interface (API) and an abstract virtual machine (AVM). For the OS itself: a hardware abstraction layer (HAL)."],
      ["Performance metrics", "Latency/response time, throughput, overhead, fairness and predictability."],
      ["Batch system", "Keeps the CPU busy with a queue of jobs; the OS loads the next job while the current one runs."],
      ["Time-sharing / multiprogramming", "Multiple users and programs on the computer at the same time, with interactive performance."],
    ],
    feller: [
      "Availability goes up when MTTF increases or MTTR decreases, not the other way round (2023 Q2).",
      "Poor OS reliability means the OS fails at its own job, for example a memory leak in one program making other programs stop responding (2024 Q1). A bug that crashes only that program is not an OS reliability failure.",
      "Latency (how long one task takes) and throughput (tasks per unit time) are different metrics. Improving one can hurt the other.",
    ],
    eksamen: [
      ["2023 Q1 (2 p)", "Why is application isolation important? An error in one application should not disrupt other applications."],
      ["2023 Q2 (2 p)", "How is availability improved? Increase MTTF or decrease MTTR."],
      ["2024 Q1 (2 p)", "Symptom of poor OS reliability: a memory leak in one program causes other programs to stop responding."],
      ["2024 Q2 (2 p)", "Definition of virtualisation: providing the illusion of resources that may not be physically present."],
    ],
    svar: "Pure multiple choice so far. Learn the three roles and the six challenges with the lecture's one-line definitions.",
  },
  {
    slug: "kernel",
    del: 1,
    tittel: "The kernel abstraction",
    vekt: 4,
    forelesning: "Lecture 2: The kernel abstraction",
    ospp: "OSPP ch. 2",
    kjerne:
      "A process is an instance of a program, running with limited rights. The hardware supports this with dual-mode operation: in kernel mode code executes with the full privileges of the hardware, and in user mode only with the privileges the kernel grants. The hardware needs privileged instructions, limits on memory accesses, a timer that regains control from a looping program, and a safe way to switch modes. User mode switches to kernel mode on three events: 1) interrupts, triggered by the timer and I/O devices; 2) exceptions, triggered by unexpected or malicious program behaviour; 3) system calls, a request by the program for the kernel to do an operation on its behalf through a limited number of carefully coded entry points. Kernel mode returns to user mode when a new process or thread starts, on return from an interrupt, exception or system call, on a context switch, and on an upcall (UNIX signal). Interrupts are taken safely through an interrupt vector (a table of handlers set up by the kernel), an atomic transfer of control, and transparent restartable execution. The handler runs on a per-processor interrupt stack in kernel memory, because the kernel cannot trust the user process's stack.",
    stikkord: [
      "Process = instance of a program running with limited rights",
      "Dual mode: kernel mode (all privileges) vs user mode (what the kernel grants)",
      "Hardware needs: privileged instructions, memory limits, timer, safe mode switch",
      "User → kernel: interrupt (async: timer, I/O) · exception (sync: fault) · system call (sync: request)",
      "Kernel → user: new process/thread, return from interrupt/exception/syscall, context switch, upcall (signal)",
      "Safe entry: interrupt vector + atomic transfer + restartable execution",
      "Handler runs on a per-processor interrupt stack in kernel memory: the user stack cannot be trusted",
    ],
    begreper: [
      ["Process", "An instance of a program, running with limited rights. It has one or more threads and an address space (its set of rights: memory it can access and other permissions)."],
      ["Dual-mode operation", "Kernel mode: full hardware privileges. User mode: only the privileges the kernel grants."],
      ["Privileged instruction", "Available only in kernel mode, for example changing the mode, the page table pointer or disabling interrupts. In user mode it causes an exception."],
      ["Interrupt", "An asynchronous signal to the processor that an external event has occurred (2025 Q3). Triggered by the timer and I/O devices."],
      ["Exception", "Synchronous, caused by the running program: divide by zero, illegal memory reference, privileged instruction in user mode. A timer interrupt is not an exception (2023 Q7)."],
      ["Trap", "A general term for a synchronous transfer from user mode to kernel mode (2023 Q6, 2025 Q10). System calls and exceptions are traps."],
      ["System call", "Protected procedure call into the kernel. The kernel stub locates the arguments, copies them from user memory into kernel memory, validates them, does the operation and copies results back."],
      ["Interrupt vector", "Table set up by the kernel with pointers to the code to run on each kind of event."],
      ["Interrupt stack", "Per-processor stack in kernel memory. The handler cannot run on the user stack, because the kernel cannot trust its state (2025 Q17)."],
      ["Interrupt masking", "The handler runs with interrupts off; the kernel can also disable them (x86: CLI/STI, on the current CPU only)."],
      ["Bottom half / top half", "In OSPP the bottom half runs at interrupt time with interrupts disabled: non-blocking, quick, it wakes a kernel thread (the top half) to do the real work. Linux uses the opposite names."],
      ["Upcall", "A method used by the kernel to notify a user process of some event (2024 Q8). The UNIX signal. Signal handler = interrupt vector, signal stack = interrupt stack."],
      ["Polling vs interrupts", "Polling: the kernel waits until I/O is done, which wastes CPU cycles (2024 Q9). Interrupts let the kernel do other work meanwhile."],
      ["DMA", "Direct memory access: the device reads and writes memory itself, instead of programmed I/O by the CPU."],
      ["Microkernel", "Design philosophy «what can be at user level, should be» (2024 Q10). A monolithic kernel runs most services in kernel mode."],
      ["User-level VM player", "Runs as an application but installs a kernel driver that redirects the interrupt table. An upcall from the host kernel to the VM player is analogous to an interrupt from a device to the CPU (2023 Q3)."],
    ],
    feller: [
      "Arithmetic like c++ or int x = 5 runs in user mode without the kernel. printf ends in a write system call and triggers a mode switch (2023 Q8, kernel exercise 2).",
      "A trap is synchronous and goes from user to kernel. An interrupt is asynchronous.",
      "The atomic return at the end of a handler restores the PC, the stack, the status word and switches to user mode. It does not switch to kernel mode (2023 Q4).",
      "On x86 the stack pointer is saved twice on the interrupt stack: once by the hardware (the user SP) and once by the handler (the kernel SP). They are different stack pointers.",
      "The kernel validates every system call argument (bad fd: EBADF, bad pointer: EFAULT, bad count: EINVAL) on its own; checks in your program are policy on top of that.",
      "Installing a handler for SIGTERM stops the default kill; SIGKILL cannot be caught. A NULL dereference raises SIGSEGV, an exception delivered as a signal.",
    ],
    funksjoner: [
      ["signal(2)", "Install a signal handler: signal(SIGUSR1, handler). sigaction(2) is the more precise interface."],
      ["kill(2)", "Send a signal to a process. kill -SIGUSR1 <pid> from the shell."],
      ["getpid(2)", "The calling process's id."],
      ["strace(1)", "Shows every system call a program makes: strace -e trace=openat,read,write ./prog."],
    ],
    kode: {
      tittel: "Upcall: catching signals (kernel exercise 5)",
      kode: `#include <signal.h>
#include <stdio.h>
#include <unistd.h>

void handler(int num) {
    printf("We caught a signal %d\\n", num);
}

int main(void) {
    signal(SIGTERM, handler);
    signal(SIGUSR1, handler);
    while (1) {
        printf("Sleeping for 5 seconds...\\n");
        sleep(5);
    }
}`,
    },
    eksamen: [
      ["2023 Q3–Q8 (12 p)", "Upcall ≈ device interrupt; atomic return does not switch to kernel mode; bottom half facts; trap definition; timer interrupt is not an exception; printf triggers a mode switch."],
      ["2024 Q8–Q10 (6 p)", "Upcall definition; polling wastes CPU cycles; microkernel philosophy."],
      ["2025 Q3, Q10, Q14, Q17 (8 p)", "Interrupt and trap definitions; fork vs CreateProcess; why a separate interrupt stack."],
    ],
    svar: "Mostly multiple choice with one exact definition among near-misses. Watch the words synchronous/asynchronous and user-to-kernel/kernel-to-user: the wrong options swap exactly one of them.",
  },
  {
    slug: "process-api",
    del: 1,
    tittel: "Processes and the programming interface",
    vekt: 5,
    forelesning: "Lecture 3: The programming interface",
    ospp: "OSPP ch. 3",
    kjerne:
      "UNIX splits process creation in two. fork creates a copy of the current process and starts it running; it takes no arguments. Both processes continue right after fork: it returns 0 in the child and the child's pid in the parent (−1 on error). exec changes the program being run by the current process and does not return on success. wait makes the parent block until a child has exited and collects its exit status. A shell is a loop: read a line, fork, exec the program in the child, wait in the parent. Windows CreateProcess instead creates a new process and loads the program from disk in one call. UNIX I/O is uniform (open, close, read, write for files, devices and pipes), you open before use and get a file descriptor, data is byte-oriented and kernel-buffered, and you close explicitly. pipe creates a one-way channel between processes, and dup2 redirects a descriptor, which is how a shell implements | and >. Memory in a process: code (text), static data (globals), heap for dynamic memory (malloc) and a stack for local variables and return addresses.",
    stikkord: [
      "fork → copy of the process · returns 0 in the child, the child's pid in the parent, −1 on error",
      "exec → replaces the running program · returns only on error",
      "wait → parent blocks until a child exits, collects its status",
      "Shell = loop: read line → fork → exec in child → wait in parent",
      "Windows CreateProcess = create + load program in one call",
      "UNIX I/O: open → file descriptor → read/write → close · same calls for files, devices, pipes",
      "pipe + dup2 → how the shell does | and >",
      "Memory: code · data (globals) · heap (malloc) · stack (locals, return addresses)",
    ],
    begreper: [
      ["fork", "Creates a copy of the current process. Returns 0 in the child, the child's pid in the parent, −1 on error. The child gets its own copy of the address space (with copy-on-write in practice)."],
      ["exec", "Replaces the program of the current process: loads it into the address space, copies the arguments, starts at the entry point. Returns only on error."],
      ["wait / waitpid", "Blocks until a child has exited (2025 Q20) and collects its exit status. Returns immediately if a child has already exited."],
      ["Zombie / orphan", "Zombie: a child that has exited but not been waited for. Orphan: a child whose parent exited; it is adopted by init, which reaps it."],
      ["CreateProcess", "Windows: one call that creates the process and reads the executable image from disk. fork copies the parent image instead (2025 Q14)."],
      ["Process control block (PCB)", "The kernel's record of a process: state, saved registers, open files, memory mapping."],
      ["File descriptor", "A reference identifier for a file resulting from a call to open() or create() (2023 Q20). 0 = stdin, 1 = stdout, 2 = stderr."],
      ["Pipe", "A kernel buffer with a read end and a write end. A reader blocks while it is empty and gets EOF when every write end is closed."],
      ["Stack", "Local variables and return addresses of function calls (2023 Q10, 2024 Q4). Example: void f(void) { int a; }"],
      ["Heap", "Dynamic memory (2024 Q3), for example large buffers or structures: void *mem = malloc(256);"],
      ["Running the same program twice", "The OS makes separate copies of static data, heap and stack, and shares the program's instructions (2024 Q5)."],
      ["Fork bomb", "while (1) fork(); grows exponentially until the process table or memory is exhausted. The OS can limit processes per user (ulimit -u), because every new process needs the fork system call (2023 Q9)."],
    ],
    feller: [
      "n fork() calls in a row (no if) give 2ⁿ processes in total, the original included.",
      "Output buffering: stdout is line-buffered to a terminal but fully buffered to a pipe or file. printf(\"x\") without \\n before fork can be printed twice, because the buffer is copied into the child.",
      "A variable changed in the child is not seen by the parent after fork. Threads share it; processes do not.",
      "execve needs a full path (/bin/ls) and the environment; execvp searches PATH and uses the current environment.",
      "Code after a successful exec never runs. Put perror and exit(1) right after it to catch failures.",
      "wait(NULL) reaps only one child. With five children you need five waits (or a loop) to reap all.",
      "2024 Q21 had a known typo: the intended code is if (f == 0) (children print and exit). The solution assumes f == 0.",
      "atoi does not detect errors (returns 0). strtol does.",
    ],
    funksjoner: [
      ["fork(2)", "pid_t fork(void); in <unistd.h>."],
      ["execve(2)", "int execve(const char *path, char *const argv[], char *const envp[]); the raw system call."],
      ["execvp(3)", "int execvp(const char *file, char *const argv[]); searches PATH. argv ends with NULL."],
      ["wait(2) / waitpid(2)", "pid_t waitpid(pid_t pid, int *status, int options); WIFEXITED/WEXITSTATUS read the status. <sys/wait.h>."],
      ["exit(3) / _exit(2)", "exit flushes stdio buffers and runs atexit handlers; _exit does not."],
      ["pipe(2)", "int pipe(int fd[2]); fd[0] is the read end, fd[1] the write end."],
      ["dup2(2)", "int dup2(int oldfd, int newfd); makes newfd refer to the same file as oldfd, for example dup2(fd[1], 1)."],
      ["open(2), read(2), write(2), close(2)", "Raw file I/O with descriptors. read/write return the number of bytes, 0 at EOF, −1 on error."],
      ["fopen(3), fprintf(3), fgets(3), fclose(3)", "Buffered stdio on top of the system calls."],
      ["atoi(3) / strtol(3)", "Convert a string to an integer (command-line arguments)."],
      ["strtok(3)", "Split a line into tokens, as in the exam shell."],
      ["malloc(3) / free(3)", "Allocate and free heap memory."],
      ["perror(3)", "Print a message with the text for errno."],
    ],
    kode: {
      tittel: "fork, exec, wait (programming API exercise 1)",
      kode: `#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    printf("before fork: pid=%d\\n", getpid());
    pid_t pid = fork();
    if (pid == 0) {
        char *args[] = { "ls", "-l", NULL };
        execvp(args[0], args);
        perror(args[0]);   /* only reached if exec failed */
        exit(1);
    }
    printf("parent: waiting for child %d\\n", pid);
    wait(NULL);
    printf("parent: child finished\\n");
    return 0;
}`,
    },
    eksamen: [
      ["2023 Q9 (10 p)", "Write a fork bomb, explain the consequence, and how the OS can guard against it."],
      ["2023 Q10 (10 p)", "What the stack and the heap are used for, with a 2–3-line C snippet for each."],
      ["2024 Q3–Q5 (6 p)", "Heap = dynamic memory, stack = local variables, what is copied when two copies of a program run."],
      ["2024 Q21 (10 p)", "Five-iteration fork loop: describe the output and whether it is always the same (it is not: scheduling order)."],
      ["2024 Q22 (10 p)", "Write a program that creates numbers.txt with 1–30 on separate lines (fopen, fprintf, fclose; man pages attached)."],
      ["2025 Q8, Q20 (4 p)", "What the OS does when a program is run; what wait() does."],
      ["2025 Q22 (10 p)", "Fill in a simple shell: <sys/wait.h>, char, while, printf, args, fork, 0, execvp, waitpid, return."],
      ["2025 Q23 (10 p)", "Write ./myprog N \"String\": atoi(argv[1]) and print argv[2] N times without newlines (atoi man page attached)."],
    ],
    svar: "Every exam has at least one C program to write. Write complete, compilable C with the right headers, and check argument order against the attached man page. Pseudocode gives partial credit, but correct function names give the points. For «describe the output», state who prints what, and whether the order is deterministic and why.",
  },

  // ───────────── 2 Concurrency ─────────────
  {
    slug: "threads",
    del: 2,
    tittel: "Threads",
    vekt: 5,
    forelesning: "Lecture 4: Concurrency and threads",
    ospp: "OSPP ch. 4",
    kjerne:
      "A thread is a single execution sequence that represents a separately schedulable task. The thread abstraction gives the illusion of an infinite number of processors, where threads execute with variable speed, so programs must be designed to work with any schedule. Threads in a process share code, globals and heap; each has its own stack and registers, kept in a thread control block (TCB). The thread API is thread_create, thread_yield, thread_join and thread_exit; with POSIX threads that is pthread_create, sched_yield, pthread_join and pthread_exit. On Linux pthread_create becomes a clone system call with flags to share the address space, file descriptors and signal handlers, while fork is clone without sharing. A context switch is voluntary (yield, join on an unfinished thread) or involuntary (an interrupt or exception, or a higher-priority thread). With kernel threads the kernel switches; with user-level (green) threads a library does it inside one process, and preemption comes from a timer signal.",
    stikkord: [
      "Thread = one execution sequence, scheduled separately",
      "Abstraction: infinite virtual processors with unpredictable speed → correct for any schedule",
      "Shared: code, globals, heap · own: stack and registers (in the TCB)",
      "API: pthread_create, sched_yield, pthread_join, pthread_exit",
      "Linux: pthread_create and fork are both clone, with different sharing flags",
      "Context switch: voluntary (yield, join) or involuntary (interrupt, higher priority)",
      "Kernel threads: the kernel switches · green threads: a library switches inside one process",
    ],
    begreper: [
      ["Thread", "A single execution sequence that represents a separately schedulable task."],
      ["Thread abstraction", "Each thread runs on its own virtual processor with unpredictable and variable speed (2023 Q13, 2025 Q9)."],
      ["Thread control block (TCB)", "Per-thread state: saved registers, stack pointer, state. Shared state (code, globals, heap) is per process."],
      ["Thread states", "Init → Ready → Running → Waiting/Ready → Finished. The scheduler moves threads between the ready list and the CPU."],
      ["Yield", "The thread gives up the CPU so that another thread can be scheduled (2024 Q12, 2025 Q7)."],
      ["Cooperative thread", "A thread that yields to let other threads run (2025 Q16). Preemptive threads are interrupted by the timer."],
      ["Join", "Wait for a thread to exit and get its return value."],
      ["Fork/join concurrency", "Threads share data only before fork and after join, which keeps them independent (merge sort, parallel copy, a thread per web connection)."],
      ["Kernel vs user-level threads", "Kernel threads (Linux, macOS): each thread operation is a system call, simple but many mode switches. Green threads: a library switches threads inside one process; no parallelism on multiple cores."],
      ["Threads vs processes", "Threads require less resources and overhead to create (2024 Q11), and share memory without extra setup."],
      ["clone(2)", "Linux creates both threads and processes with clone; the flags decide what is shared."],
    ],
    feller: [
      "The order of output from several threads is not deterministic. Only what happens before create or after join is ordered.",
      "The order of the joins does not change which thread finishes first; it only decides the order in which main waits.",
      "pthread_create returns 0 on success and an error number on failure (not −1 with errno).",
      "Passing &i of a loop variable to several threads is a race: the loop may change i before the thread reads it. Pass (void *)(long)i, or a separate variable per thread.",
      "Returning an int through void *: pthread_exit((void *)(long)x) and read it with void *ret; (long)ret. Never return a pointer to a local variable.",
      "main returning ends the whole process, killing threads that are still running. Join them first.",
      "A thread's stack is limited; deep recursion in a thread overflows sooner than in main.",
      "Compile with -pthread.",
    ],
    funksjoner: [
      ["pthread_create(3)", "int pthread_create(pthread_t *thread, const pthread_attr_t *attr, void *(*start)(void *), void *arg);"],
      ["pthread_join(3)", "int pthread_join(pthread_t thread, void **retval);"],
      ["pthread_exit(3)", "void pthread_exit(void *retval); same as returning retval from the start function."],
      ["pthread_self(3)", "Id of the calling thread."],
      ["sched_yield(2)", "Give up the CPU voluntarily."],
      ["clone(2)", "The system call behind both fork and pthread_create on Linux."],
    ],
    kode: {
      tittel: "Create and join, returning a value (exam 2023 Q11 pattern)",
      kode: `#include <stdio.h>
#include <pthread.h>

void *calculate_sum(void *arg) {
    (void)arg;
    long sum = 0;
    for (int i = 1; i <= 1000; i++)
        sum += i;
    return (void *)sum;       /* same as pthread_exit((void *)sum) */
}

int main(void) {
    pthread_t t;
    void *ret;
    pthread_create(&t, NULL, calculate_sum, NULL);
    pthread_join(t, &ret);
    printf("The sum of integers from 1 to 1000: %ld\\n", (long)ret);
    return 0;
}`,
    },
    eksamen: [
      ["2023 Q11 (10 p)", "Write a pthread program where a thread sums 1–1000 and returns it as the exit status; main joins and prints."],
      ["2023 Q13–Q14 (4 p)", "Thread abstraction; a one-parameter wrapper for pthread_create needs the function pointer."],
      ["2024 Q11–Q12 (4 p)", "Main benefit of threads over processes; what yielding means."],
      ["2024 Q23 (16 p)", "Fill in a pthread program: stdio.h, pthread, param, exit, NUMTHREADS, create, go, join."],
      ["2025 Q7, Q9, Q16 (6 p)", "Yield, thread abstraction, cooperative thread."],
    ],
    svar: "Know pthread_create and pthread_join by heart, with argument order and types, and how a value travels through void *. Fill-in tasks are worth many points and are lost on one wrong keyword.",
  },
  {
    slug: "synchronisation",
    del: 2,
    tittel: "Synchronisation",
    vekt: 5,
    forelesning: "Lecture 7: Synchronisation",
    ospp: "OSPP ch. 5",
    kjerne:
      "When threads read and write shared memory concurrently, the result depends on the schedule, the compiler and hardware may reorder instructions, and multi-word operations are not atomic. A race condition is when the output of a concurrent program depends on the order of operations between threads. Mutual exclusion means only one thread does a particular thing at a time, and the code it protects is a critical section. A lock is acquired before the critical section and released after; all synchronisation involves waiting. A condition variable lets a thread wait inside a critical section: wait atomically releases the lock and gives up the processor, and reacquires the lock when woken; signal wakes one waiter and broadcast wakes all. Always wait in a while loop, because with Mesa semantics the woken thread only goes on the ready list and the state may have changed before it runs. A semaphore has a non-negative integer value: P waits until it is greater than zero and decrements it, V increments it. Locks are implemented by disabling interrupts on a uniprocessor and with atomic read-modify-write instructions (test-and-set, compare-and-swap) and spinlocks on a multiprocessor.",
    stikkord: [
      "Race condition = the result depends on the order of operations between threads",
      "Critical section = code only one thread may run at a time (mutual exclusion)",
      "Lock: acquire before, release after",
      "Condition variable: wait releases the lock and sleeps atomically · signal wakes one · broadcast wakes all",
      "Mesa semantics → always wait in a while loop",
      "Semaphore: P waits for > 0 and decrements · V increments · initialised to 1 = lock",
      "Implementation: disable interrupts (uniprocessor) · test-and-set / compare-and-swap, spinlocks (multiprocessor)",
    ],
    begreper: [
      ["Race condition", "The output of a concurrent program depends on the order of operations between threads."],
      ["Mutual exclusion", "Only one thread does a particular thing at a time."],
      ["Critical section", "A piece of code that only one thread can execute at once."],
      ["Lock", "acquire waits until the lock is free and takes it; release frees it and wakes a waiter. Safety: at most one holder. Progress: if no one holds it, acquire gets it."],
      ["Safety / liveness", "Too much milk: at most one person buys (safety); someone buys if needed (liveness)."],
      ["Condition variable", "Wait: atomically release the lock and relinquish the processor, reacquire when woken. Signal: wake one waiter. Broadcast: wake all. Memoryless: a signal with no waiter is lost."],
      ["Mesa vs Hoare semantics", "Mesa: signal puts the waiter on the ready list and the signaller keeps the lock and CPU (so: while loop). Hoare: signal hands lock and CPU to the waiter immediately."],
      ["Semaphore", "Non-negative integer with atomic P (wait for > 0, then decrement) and V (increment, wake a waiter). Initialised to 1 it works as a lock (2025 Q5). Unlike a CV it remembers V calls."],
      ["Spinlock", "A lock where the processor waits in a loop for the lock to become free. Assumes the lock is held for a short time; used inside the kernel and to implement other locks."],
      ["Test-and-set / compare-and-swap", "Atomic read-modify-write instructions; the hardware prevents intervening accesses."],
      ["Memory barrier", "An instruction preventing reordering of memory accesses across the barrier (2024 Q13)."],
      ["Bounded buffer", "Producer/consumer with a fixed-size buffer: wait while empty in get, wait while full in put. With semaphores: mutex = 1, emptySlots = MAX, fullSlots = 0."],
      ["CSP (Go)", "One thread owns each shared object; others send it messages. No memory races."],
    ],
    feller: [
      "if instead of while around cond_wait is the classic bug: after waking, the condition may be false again (another thread got there first, or a spurious wakeup).",
      "Always hold the lock when calling wait, signal and broadcast, and when touching the shared state.",
      "Locking the same non-recursive mutex twice in one thread deadlocks the thread on itself (synchronisation exercise 1.5).",
      "A race may run correctly thousands of times before it fails. Passing tests does not prove the absence of a race.",
      "counter++ is a read, an add and a write. Two threads can both read the old value and lose an update.",
      "Keep the critical section minimal: compute locally, then lock only around the update of the shared variable (2023 Q12).",
      "A data race is undefined behaviour in C: the compiler may cache, reorder or remove accesses to the shared variable.",
      "A problem unique to multicore systems is that lock contention can be much greater (2024 Q14). Atomic instructions and barriers exist on unicore too.",
      "In the semaphore bounded buffer, take the counting semaphore before the mutex. The other order can deadlock.",
    ],
    funksjoner: [
      ["pthread_mutex_lock(3) / pthread_mutex_unlock(3)", "Acquire and release. Initialise with PTHREAD_MUTEX_INITIALIZER or pthread_mutex_init(3)."],
      ["pthread_cond_wait(3)", "int pthread_cond_wait(pthread_cond_t *cond, pthread_mutex_t *mutex); called with the mutex held."],
      ["pthread_cond_signal(3) / pthread_cond_broadcast(3)", "Wake one or all waiters."],
      ["sem_init(3), sem_wait(3), sem_post(3)", "POSIX semaphores in <semaphore.h>: sem_init(&s, 0, 1) for a lock between threads."],
      ["pthread_mutexattr_settype(3)", "Make a recursive mutex with PTHREAD_MUTEX_RECURSIVE."],
    ],
    kode: {
      tittel: "Condition variable pattern",
      kode: `pthread_mutex_lock(&lock);
while (!ready)                        /* while, not if */
    pthread_cond_wait(&cond, &lock);  /* releases lock while asleep */
/* ready is true and we hold the lock */
pthread_mutex_unlock(&lock);

/* the other thread */
pthread_mutex_lock(&lock);
ready = 1;
pthread_cond_signal(&cond);
pthread_mutex_unlock(&lock);`,
    },
    eksamen: [
      ["2023 Q12 (10 p)", "Ten threads each sum a range into a global sum: describe the minimal critical section and where to place a mutex."],
      ["2024 Q13–Q14 (4 p)", "Memory barrier; synchronisation problem unique to multicore."],
      ["2025 Q5 (2 p)", "A semaphore emulates a lock when initialised to 1."],
      ["2025 Q21 (8 p)", "Order the output of two threads that hand off with two mutex/condvar pairs."],
    ],
    svar: "For «where do you lock»: name the shared variable, show that the read-modify-write is the critical section, and lock only around it. For output-order tasks, trace step by step: who holds which lock, who is waiting, and what each signal wakes.",
  },
  {
    slug: "multi-object",
    del: 2,
    tittel: "Multi-object synchronisation and deadlock",
    vekt: 3,
    forelesning: "Lecture 8: Multi-object synchronisation",
    ospp: "OSPP ch. 6",
    kjerne:
      "With many locks in a large program we get problems with performance, correctness and deadlock. A program with many threads can still be slow on a multiprocessor because of thread creation overhead, lock contention, shared data pinging between cores, and false sharing. Cache coherence makes the system behave as if there is one copy of the data: any number of caches may hold a read-only copy, but at most one may hold a modified copy, and a write first invalidates all other copies. Because coherence works on whole cache lines, two cores writing different variables in the same line keep invalidating each other's cache. Contention is reduced with fine-grained locking, per-processor data structures and ownership (staged) architectures, and when locks stay busy with MCS locks or read-copy-update (RCU). A deadlock is circular waiting for resources. It needs four conditions: limited access to resources, no preemption, multiple independent requests (wait while holding) and a circular chain of requests. Deadlock can be prevented by limiting behaviour (enough resources, no wait while holding, lock ordering), avoided by predicting the future (Banker's algorithm), or detected and repaired.",
    stikkord: [
      "Many locks → problems with performance, correctness and deadlock",
      "Slow on multicore: creation overhead, lock contention, cache lines pinging, false sharing",
      "Cache coherence: many read copies or one modified copy · a write invalidates the others",
      "False sharing: different variables in the same cache line → constant invalidation",
      "Less contention: fine-grained locks, per-processor data, MCS locks, RCU",
      "Deadlock needs all four: limited access, no preemption, wait while holding, circular wait",
      "Handle it: prevent (lock ordering) · avoid (Banker's) · detect and repair",
    ],
    begreper: [
      ["Cache coherence", "The system behaves as if there is one copy of the data. Read: any number of copies. Write: invalidate all other copies first, then keep the modified copy (write back)."],
      ["False sharing", "An entire cache line is presumed shared across cores when the cores in fact reference unique addresses within that line (2023 Q15, 2024 Q15)."],
      ["Lock contention", "Only one thread at a time can hold a lock, so the others wait."],
      ["Fine-grained locking", "Partition an object into subsets, each with its own lock, for example one lock per hash bucket."],
      ["MCS lock", "A queue of waiters built with compareAndSwap; each waiter spins on its own location, so the lock is passed without all cores fighting over one cache line."],
      ["RCU (read-copy-update)", "Readers proceed without a lock; one writer at a time holds the write lock (2024 Q16), publishes a new version atomically, and frees the old version after a grace period."],
      ["Deadlock", "Circular waiting for resources. Deadlock implies starvation, but not vice versa."],
      ["Starvation", "A thread waits indefinitely."],
      ["Four necessary conditions", "Limited access to resources, no preemption, multiple independent requests (wait while holding), circular chain of requests. Preemption is not one of them (2024 Q17)."],
      ["Lock ordering", "Always acquire locks in a fixed order, which removes circular waiting."],
      ["Safe / unsafe / doomed state", "Safe: for any future sequence of requests, all can eventually be granted. Unsafe: some sequence can deadlock. Doomed: all computations lead to deadlock."],
      ["Banker's algorithm", "Each thread states its maximum need in advance. Grant a request only if the resulting state is safe, that is, there is an order in which every thread can get its remaining maximum and finish."],
      ["Detect and repair", "Find cycles in the wait-for graph, then proceed without the resource or roll back and retry (transactions)."],
    ],
    feller: [
      "False sharing is not two cores using the same variable; it is different variables in the same cache line.",
      "The lecture's cache test (64-core Opteron): one thread 51 cycles, two threads on two arrays 52, two on one array 197, two on alternate elements 127.",
      "Unsafe does not mean deadlocked, only that some sequence of requests can deadlock.",
      "In Banker's algorithm the sum of maximum needs may exceed the total resources; what matters is that some order lets every thread finish.",
      "Need = Max − Allocation. Check a thread against Available, and when it finishes add its whole Allocation back to Available.",
      "Test-and-test-and-set still makes the lock value ping between caches when it is released.",
    ],
    eksamen: [
      ["2023 Q15, 2024 Q15 (MC)", "Definition of false sharing."],
      ["2025 Q26 (5 p)", "Explain false sharing (2 p), why it occurs (2 p), and its performance impact (1 p)."],
      ["2024 Q16 (2 p)", "RCU allows one write at a time."],
      ["2024 Q17 (2 p)", "Which is not a necessary condition for deadlock: preemption."],
    ],
    svar: "For false sharing: cache coherence works on cache lines (typically 64 bytes); a write invalidates the whole line in other cores' caches; the result is coherence traffic and reloads, higher latency and poor scaling. Fix by padding or aligning the data so each core's variables sit in their own line.",
  },
  {
    slug: "scheduling",
    del: 2,
    tittel: "Scheduling",
    vekt: 4,
    forelesning: "Lecture 9: Scheduling",
    ospp: "OSPP ch. 7",
    kjerne:
      "A scheduling policy decides what to do next when several threads are ready to run. The lecture measures it with latency/response time (how long a task takes to complete), throughput, overhead, fairness and predictability. FIFO runs tasks in arrival order until they complete or give up the processor: simple, minimal overhead, and optimal for average response time when tasks are equal in size, but poor when sizes vary. Shortest job first (SJF, often called shortest remaining time first, SRTF) always runs the task with the least remaining work: optimal for average response time, but it can starve long tasks and is pessimal in variance. Round robin gives each task the CPU for a fixed time quantum and puts it back in line if it does not finish. With variable task sizes it approximates SJF; with equal sizes it gives very poor average response time. A short quantum gives responsiveness but high switching overhead; a long one gives less overhead and approaches FIFO. Max-min fairness gives I/O-bound tasks what they need first and splits the rest evenly. A multi-level feedback queue (MFQ) is a set of round-robin queues with different priorities: high-priority queues have short time slices, new tasks start at the top, and a task that uses its whole slice drops one level. On multiprocessors, per-processor ready lists with affinity scheduling reuse the cache, and gang scheduling runs the threads of a parallel program at the same time.",
    stikkord: [
      "Metrics: response time, throughput, overhead, fairness, predictability",
      "FIFO: arrival order · simple · bad when a long job comes first",
      "SJF/SRTF: least remaining work first · optimal average · can starve long jobs",
      "Round robin: fixed quantum · ≈ SJF with mixed sizes · bad with equal sizes",
      "Short quantum → responsive, high overhead · long quantum → approaches FIFO",
      "MFQ: priority queues of RR · short slices on top · uses whole slice → drops a level",
      "Multiprocessor: affinity scheduling (reuse cache) · gang scheduling (parallel programs together)",
    ],
    begreper: [
      ["Response time (two definitions!)", "Slides and 2025 Q12: time until the task completes. Exercise sheet (OSTEP) and 2023 Q17: time from arrival until it first runs. The exam states which one it uses."],
      ["Turnaround time", "Completion time minus arrival time."],
      ["Wait time", "Time spent in the ready queue, not running: turnaround minus run time."],
      ["Throughput / overhead", "Tasks completed per unit time / extra work done by the scheduler (context switches)."],
      ["Preemptive / work-conserving", "Preemptive: resources can be taken from a running task. Work-conserving: the resource is used whenever there is a task to run."],
      ["FIFO", "Arrival order, run to completion. Optimal for equal-sized tasks; bad when a long task arrives first."],
      ["SJF / SRTF", "Shortest remaining work first. Optimal average response time; needs to know task lengths and can starve long tasks."],
      ["Round robin", "Fixed time quantum per turn, then back of the queue. Quantum → ∞ gives FIFO."],
      ["Max-min fairness", "Maximise the minimum allocation: give tasks that need less than an equal share what they need, split the rest evenly."],
      ["MFQ", "Several round-robin queues by priority; short slices at high priority; drop a level when the slice expires. Balances responsiveness, overhead and fairness."],
      ["Priority boost", "(OSTEP MLFQ) Periodically move every job to the top queue, so long jobs cannot starve."],
      ["Affinity scheduling", "Per-processor ready lists; put a thread back where it last ran to reuse its cache; idle processors steal work."],
      ["Gang scheduling", "Schedule all threads of a parallel program at the same time on different processors."],
    ],
    feller: [
      "Check which definition of response time the question uses before you calculate.",
      "With equal-length jobs, round robin makes average completion time worse than FIFO (2025 Q12): all jobs finish near the end.",
      "A longer quantum decreases overhead (2025 Q18); it does not change job length.",
      "In RR, a job that finishes before its quantum ends gives up the CPU at once; the next job starts immediately.",
      "With all jobs arriving at 0: FIFO 100,10,10 gives average turnaround 110; SJF gives 50 (scheduling exercise 1).",
      "Ties in RR: when a job is preempted at the same moment another arrives, state your assumption. The exams have all jobs arrive at t = 0.",
    ],
    eksamen: [
      ["2023 Q17 (12 p)", "RR with jobs 20, 1, 5, 2 (all at t = 0), quantum 2 and 5: average response, turnaround and wait time."],
      ["2024 Q26 (4 p)", "Discuss the trade-offs between a short and a long time quantum."],
      ["2025 Q12, Q18 (3 p)", "RR vs FIFO with equal jobs; effect of a longer quantum."],
    ],
    svar: "Draw the timeline (a Gantt chart) first, write each job's start and finish time, and only then compute the averages. In discussions, connect the quantum to responsiveness and context-switch overhead.",
  },

  // ───────────── 3 Memory ─────────────
  {
    slug: "address-translation",
    del: 3,
    tittel: "Address translation",
    vekt: 5,
    forelesning: "Lecture 5: Address translation",
    ospp: "OSPP ch. 8",
    kjerne:
      "Every load and store uses a virtual address that the hardware (the MMU) translates to a physical address, using tables the kernel sets up per process. The goals are memory protection, sharing, sparse address spaces, efficiency and portability. Base and bounds gives each process one contiguous region: the hardware adds the base and checks against the bound. It is simple, fast and safe, but cannot protect the code from the program itself, share memory or grow the stack and heap. Segmentation gives each process an array of base-and-bound pairs, one per segment, each with its own permissions; it allows sharing and protection, but causes external fragmentation. Paging splits memory into fixed-size pages: a page table maps each virtual page number (VPN) to a physical frame number (PFN), and the offset passes through unchanged. Free frames are easy to find with a bitmap, and the cost is internal fragmentation. A flat page table for a large sparse address space is huge, so real systems use multi-level page tables, a tree where unused parts are left out. The page tables live in main memory, so a translation lookaside buffer (TLB) caches recent translations to avoid walking the tables.",
    stikkord: [
      "Every load/store: virtual address → MMU → physical address, using per-process tables",
      "Base and bounds: one contiguous region · simple, but no sharing and no growing heap/stack",
      "Segmentation: base and bound per segment with permissions · external fragmentation",
      "Paging: VPN → PFN via the page table · offset unchanged · internal fragmentation",
      "Multi-level page table: tree that leaves out unused parts → fits sparse address spaces",
      "Page tables live in RAM → the TLB caches recent translations",
    ],
    begreper: [
      ["Virtual / physical address", "The address the program uses vs the address sent to memory. The MMU translates."],
      ["Base and bounds", "One region per process: physical = base + virtual, if virtual < bound. On a context switch the base and bound registers are saved and restored."],
      ["Segmentation", "Each process has an array of base and bound registers, one pair per segment (2024 Q18), each with permissions. External fragmentation."],
      ["Paging", "Fixed-size pages and frames; the page table maps VPN → PFN; the offset is copied unchanged. Internal fragmentation."],
      ["Offset bits", "log₂(page size). 4 KiB pages → 12 bits; 256 B → 8 bits; 16 KiB → 14 bits."],
      ["Page table entries", "2^(VPN bits) = 2^(virtual address bits − offset bits) entries in a flat table."],
      ["Multi-level page table", "The VPN is split into an index per level; second-level tables exist only for used regions. Efficient for sparse address spaces."],
      ["TLB", "Cache of recent virtual page → physical frame translations, avoiding the page table walk (2025 Q6)."],
      ["Tagged TLB", "Each entry has a process id, so the TLB need not be flushed on a context switch."],
      ["Inverted page table", "Hash from virtual page to physical frame; size proportional to physical memory."],
      ["Copy on write", "fork copies the page table and marks pages read-only; a write traps and the kernel copies the page then."],
      ["Fill on demand", "Start with all entries invalid; load a page from disk on its first reference."],
      ["ASLR", "Randomise the location of the heap, stack and text segment to make attacks harder (2024 Q7)."],
      ["Permissions per segment", "The code segment should not be writable (2024 Q19); stack, heap and data must be."],
    ],
    feller: [
      "Base and bounds does give process isolation. Its limitations are fragmentation, no growing heap/stack and no sharing (2024 Q6).",
      "The page table is located in RAM (main memory), not in the TLB, a register or the cache (2025 Q24).",
      "Physical address bits are not the same as virtual: PFN bits = physical address bits − offset bits.",
      "In hex with 4 KiB pages the low three hex digits are the offset; only the upper digits change in translation.",
      "Two-level page table: split the VPN bits between the levels. 36-bit address, 16 KiB pages: 22 VPN bits = 11 + 11, so 2048 entries per table (2025 Q24).",
      "An entry with present/valid bit 0 means a page fault, even if a frame number is shown.",
      "Cost of a translation = TLB lookup + P(TLB miss) × page table lookup.",
      "x86-64 uses 48 of the 64 address bits, which is why addresses in /proc/self/maps have at most 12 hex digits.",
    ],
    funksjoner: [
      ["/proc/self/maps (proc(5))", "Shows a process's virtual memory regions: code, heap, libraries, stack."],
      ["mmap(2)", "Map files or anonymous memory into the address space."],
    ],
    eksamen: [
      ["2024 Q6, Q7, Q18, Q19 (8 p)", "Base and bound limitations; ASLR; segmentation; which segment must not be writable."],
      ["2024 Q24 (9 p)", "Two-level page table with 8 + 8 + 16 bits: translate three addresses or write invalid."],
      ["2025 Q6 (2 p)", "Purpose of the TLB."],
      ["2025 Q24 (12 p)", "256-byte pages, 20-bit addresses: number of entries, offset bits, address space size, translate one address, where the page table is, and entries per table for a two-level layout."],
    ],
    svar: "Write the bit split first (VPN | offset), convert the address to binary or hex along that split, look up the VPN, check the valid bit, and glue PFN and offset together. Show the steps; it makes the right answer easy to check.",
  },
  {
    slug: "caching-vm",
    del: 3,
    tittel: "Caching and demand-paged virtual memory",
    vekt: 5,
    forelesning: "Lecture 6: Caching and virtual memory",
    ospp: "OSPP ch. 9",
    kjerne:
      "A cache is a copy of data that is faster to access than the original. Caching works because of temporal locality (programs reference the same locations again, like the instructions of a loop) and spatial locality (programs reference nearby locations). A write-through cache sends changes immediately to the next level; a write-back cache keeps them until the block is replaced. Demand-paged virtual memory uses memory as a cache for disk: a reference to an invalid page causes a page fault, the kernel finds a frame (evicting a page if needed, and writing it back if it is dirty), reads the page from disk, marks it valid and resumes the process at the faulting instruction. Hardware keeps a modified (dirty) bit and a use (recently used) bit in each page table entry, and the kernel can emulate them with page protection. Memory-mapped files use the same mechanism to give load/store access to a file. When a frame is needed a replacement policy chooses the victim: FIFO, MIN (optimal: the page used farthest in the future), LRU (least recently used, an approximation of MIN), LFU, and Clock/Nth chance (approximations of LRU). FIFO suffers from Belady's anomaly. If the working sets of the running processes do not fit in memory the system thrashes.",
    stikkord: [
      "Cache = faster copy · works because of temporal and spatial locality",
      "Write-through: send writes on at once · write-back: on replacement",
      "Page fault: invalid page → trap → find frame (evict, write back if dirty) → read from disk → valid → restart",
      "Hardware keeps a dirty bit and a use bit per page",
      "Memory-mapped files use the same mechanism",
      "Replacement: FIFO · MIN (optimal, future) · LRU (past) · Clock (cheap LRU)",
      "FIFO → Belady's anomaly · working sets too big → thrashing",
    ],
    begreper: [
      ["Temporal locality", "Memory addresses that have been accessed recently are likely to be used again in the near future (2025 Q1)."],
      ["Spatial locality", "Addresses near recently accessed ones are likely to be accessed in the near future."],
      ["Write-through", "Updates are immediately sent onward through the memory hierarchy (2025 Q15)."],
      ["Write-back", "Updates stay in the cache until the block is replaced."],
      ["Page fault", "Reference to a page that is invalid in the page table; traps to the kernel."],
      ["Dirty / use bit", "Set by hardware on a store / on a reference. Dirty pages must be written back before eviction."],
      ["Zero-on-reference", "Memory (stack, heap) is not allocated until first touched; on the first fault the kernel allocates a frame and fills it with zeros, which avoids leaking old data and pre-zeroing memory that is never used (2025 Q27)."],
      ["Copy-on-write", "After fork parent and child share frames marked read-only; a write traps and the kernel copies just that page, so fork is cheap (2025 Q27)."],
      ["Memory-mapped file", "The file is opened as a memory segment; loads and stores operate on it, with page faults bringing in data. Zero-copy, simple for large files, usable for IPC."],
      ["FIFO", "Evict the page that has been in memory longest."],
      ["MIN / OPT", "Evict the page whose next use is farthest in the future. Optimal, a lower bound no real OS can reach, because it needs the future."],
      ["LRU", "Evict the page used longest ago. Approximates MIN for programs with locality."],
      ["Clock / Nth chance", "Sweep the frames: a used page gets its bit cleared and survives; an unused page is reclaimed. Nth chance counts sweeps since last use."],
      ["Belady's anomaly", "With FIFO, more frames can give more page faults (3 2 1 0 3 2 4 3 2 1 0 4: 9 faults with 3 frames, 10 with 4). LRU and MIN never do this."],
      ["Working set / thrashing", "Working set: the locations that must be cached for a reasonable hit rate. Thrashing: the cache (memory) is too small for it."],
      ["Zipf distribution", "Popularity of the k-th item ~ 1/kᶜ; many workloads (web pages, files) follow it rather than the working-set model."],
    ],
    feller: [
      "Count the first reference to each page as a fault (compulsory miss). Memory starts empty.",
      "LRU looks backwards (last use), MIN looks forwards (next use). Mixing them up is the commonest error.",
      "In FIFO a hit does not change the order; in LRU a hit makes the page most recently used.",
      "MIN is a lower bound for every policy. If your LRU count is lower than MIN, you have counted wrong.",
      "Exercise: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 with 3 frames gives FIFO 15, LRU 12, MIN 9.",
      "malloc of a big array does not make it resident; pages arrive one by one on first touch (VmRSS grows on the first pass, caching exercise 1).",
      "LRU is not always better than FIFO on a given string. 2025 Q25 had LRU 10 against FIFO 9.",
    ],
    funksjoner: [
      ["mmap(2) / munmap(2)", "Map a file (or anonymous memory) into the address space."],
      ["/proc/self/status (proc(5))", "VmRSS shows the resident set size."],
    ],
    eksamen: [
      ["2023 Q16 (9 p)", "ABABCBDDDAEAEFABC with 3 frames: MIN 7, FIFO 9, LRU 9."],
      ["2025 Q1, Q15 (4 p)", "Temporal locality; write-through."],
      ["2025 Q25 (9 p)", "ABCADBEFACD with 3 frames: MIN 7, FIFO 9, LRU 10."],
      ["2025 Q27 (6 p)", "What zero-on-reference and copy-on-write are, and why they are useful."],
    ],
    svar: "For page replacement, write a table with one column per reference: the frames after the step and F for a fault. For each eviction say which page goes and why (oldest / least recently used / used farthest in the future). For explanations, give the mechanism (page fault, read-only marking) and the benefit (time and memory saved).",
  },

  // ───────────── 4 Storage ─────────────
  {
    slug: "storage",
    del: 4,
    tittel: "Storage devices and the file API",
    vekt: 2,
    forelesning: "Lecture 10: Storage systems",
    ospp: "OSPP ch. 11–12",
    kjerne:
      "A file system is an abstraction on top of persistent storage. The devices give storage that usually survives crashes, block-level random access and large capacity at low cost, but relatively slow performance: a magnetic disk read takes 10–20 million processor instructions. The file system is an illusionist that hides these limits: persistence even if a crash happens during an update, named files and directories instead of block numbers, byte-addressable data on block devices, caching for performance, and controlled access to shared data. A magnetic disk access costs seek time (move the arm to the track) plus rotational delay (wait for the sector) plus transfer time. Disk scheduling reorders requests: FIFO serves them in arrival order, shortest seek time first (SSTF) serves the nearest track next. Flash has good read performance and worse random writes. The UNIX file API has create, link, unlink, createdir, rmdir, open, close, read, write and seek, and fsync to force modifications to disk.",
    stikkord: [
      "File system = illusion on top of slow, block-based, persistent storage",
      "Disk read ≈ 10–20 million instructions",
      "Disk access = seek + rotational delay + transfer",
      "Disk scheduling: FIFO (arrival order) vs SSTF (nearest track first)",
      "Flash: fast reads, slower random writes",
      "File API: create, link, unlink, open, close, read, write, seek · fsync forces data to disk",
    ],
    begreper: [
      ["Seek time", "Time to move the disk arm to the right track."],
      ["Rotational delay", "Time until the wanted sector rotates under the head. Often dominates."],
      ["Transfer time", "Time to read the sector once the head is over it."],
      ["FIFO / SSTF disk scheduling", "FIFO: arrival order. SSTF: the pending request with the shortest seek from the current head position; faster, but can starve far requests."],
      ["File", "A named collection of data: a linear sequence of bytes."],
      ["Directory", "A group of named files or subdirectories: a mapping from file name to file metadata location."],
      ["Hard link / soft link", "Hard link: a name pointing to the metadata location (inode). Soft (symbolic) link: a name pointing to another name."],
      ["Mount", "A mapping from a name in one file system to the root of another."],
      ["fsync", "Forces a file's modifications to disk, like a memory barrier. close does not guarantee durability."],
      ["unlink", "Removes a name. The data is freed when no names and no open descriptors remain."],
    ],
    feller: [
      "Seek and rotation overlap: the disk keeps rotating while the arm seeks (block 18 in the exercise: seek 40, rotation 305, transfer 30, total 375).",
      "Requests 0, 35, 18 in the simulator: FIFO 735 time units, SSTF 525.",
      "write may write fewer bytes than asked; check the return value.",
      "O_TRUNC empties an existing file when opening it; without it you overwrite from the start but keep the old tail.",
      "Use a monotonic clock (clock_gettime with CLOCK_MONOTONIC) to time operations; the wall clock can jump.",
    ],
    funksjoner: [
      ["open(2)", "open(path, O_WRONLY | O_CREAT | O_TRUNC, 0644) creates or truncates a file for writing."],
      ["creat(2)", "Equivalent to open with O_CREAT | O_WRONLY | O_TRUNC."],
      ["write(2) / read(2)", "Return the number of bytes transferred, or −1."],
      ["lseek(2)", "Move the file position."],
      ["fsync(2)", "Flush a file's data and metadata to the device."],
      ["unlink(2)", "Remove a name from a directory."],
      ["clock_gettime(2)", "clock_gettime(CLOCK_MONOTONIC, &ts) for timing."],
    ],
    eksamen: [
      ["2023 Q20 (2 p)", "What a file descriptor is."],
      ["Exercise only", "Disk timing (seek, rotation, transfer), FIFO vs SSTF, and the fops.c program (create, write 100 KB, fsync, unlink, time each step)."],
    ],
    svar: "Rarely asked on its own so far, but the file API is needed for the C programs (2024 Q22). Know open flags and the difference between close and fsync.",
  },
  {
    slug: "file-systems",
    del: 4,
    tittel: "File systems: FAT, FFS and NTFS",
    vekt: 4,
    forelesning: "File systems (13-filesys)",
    ospp: "OSPP ch. 13",
    kjerne:
      "A file system needs directories (file name → file metadata, stored as files themselves), file metadata that says where the data blocks are, and a free map. The design challenges are the index structure, the index granularity (block size), free space, locality and reliability. FAT uses a linked list: the file allocation table is a linear map of all blocks, each file is a chain of blocks, and the directory entry stores the first block. It is simple, easy to find free blocks and to append, and still used on thumb drives, but small-file and random access are slow and files fragment. FFS (the Berkeley Fast File System) keeps an inode per file in an inode array: metadata (owner, permissions, times …) and 12 direct data pointers, plus an indirect, a doubly indirect and a triply indirect pointer. This asymmetric tree is shallow for small files and deep for large ones. FFS places a directory's files in the same block group, puts new directories in different groups, and uses first-fit allocation, so small files fragment and large files stay contiguous. NTFS has a master file table (MFT) with flexible 1 KB records for metadata and small data, uses extents (runs of blocks) and journalling. Large directories are stored as B-trees.",
    stikkord: [
      "Needs: directories (name → metadata), file metadata (where the blocks are), free map",
      "FAT: linked list · directory gives the first block · slow random access, fragments",
      "FFS: inode with 12 direct + indirect, doubly and triply indirect pointers · asymmetric tree",
      "FFS locality: block groups per directory, first fit, reserve space",
      "NTFS: MFT with 1 KB records · extents · journalling",
      "Large directories: B-trees",
    ],
    begreper: [
      ["FAT", "Linked-list index; the FAT array has one entry per block holding the next block of the file. Free space = entries that are 0."],
      ["FAT volume size", "Entry bits for block numbers × block size. 28 bits and 4096-byte blocks: 2²⁸ × 2¹² = 2⁴⁰ bytes = 1 TB (2023 Q18)."],
      ["Inode", "FFS per-file metadata: owner, group, permissions (incl. setuid), times, size, and block pointers. No file name and no parent directory (2025 Q13)."],
      ["Inode array", "The data structure FFS uses at its highest level to store inodes (2023 Q19)."],
      ["Direct / indirect pointers", "4 KB blocks, 4-byte pointers: 12 direct = 48 KB; indirect block = 1K pointers = 4 MB; doubly indirect = 4 GB; triply indirect = 4 TB."],
      ["Block group", "A set of nearby cylinders. Files in the same directory go to the same group; subdirectories to different groups."],
      ["First fit", "Take the first free block. Small files fragment, large files end up contiguous."],
      ["Reserve space", "FFS keeps 10–20 % of the disk free to prevent fragmentation."],
      ["MFT", "NTFS master file table: one 1 KB record per file, holding attributes including the file name (2025 Q4), and small files' data."],
      ["Extent", "A pointer that covers a run of consecutive blocks (NTFS, ext4)."],
      ["Journalling", "Write the intended changes to a log first, so a crash leaves the file system consistent."],
      ["Permissions", "Per file (stored in the inode) in a Unix file system like FFS (2025 Q2)."],
    ],
    feller: [
      "The file name is stored in the directory, not in the inode. In NTFS the name is in the file's own MFT record.",
      "FAT random access to block n walks n links of the chain. FFS reaches any block through at most a few pointer reads.",
      "A 1-byte file in FFS needs both an inode and a whole data block.",
      "Following a FAT chain costs no disk reads if the FAT is cached in memory; otherwise each hop is a disk read.",
      "FFS simulator format (2024 Q25): the group's inode column first, then data blocks. A new directory gets its own group; files go to their parent's group.",
      "FAT has no ownership or permissions, which suits a camera, but has no journalling and (FAT32) a 4 GB file size limit.",
    ],
    eksamen: [
      ["2023 Q18–Q19 (4 p)", "Largest FAT volume with 28-bit entries and 4 KB blocks (1 TB); FFS stores inodes in an array."],
      ["2024 Q25 (7 p)", "FFS layout in simulator notation: give the commands (dir, file, delete) that produce the shown layout."],
      ["2024 Q27 (4 p)", "FAT vs NTFS for a digital camera: FAT is simpler and fits an embedded device that mostly appends files."],
      ["2025 Q2, Q4, Q13 (6 p)", "FFS permissions per file; NTFS file name in the MFT record; parent directory is not in the inode."],
    ],
    svar: "For comparisons, use the lecture's table: index structure (linked list / fixed asymmetric tree / dynamic tree), granularity (block / block / extent), free space (FAT array / bitmap / bitmap file) and locality (defragmentation / block groups / extents). Then tie the pros and cons to the use case in the question.",
  },

  // ───────────── 5 Security ─────────────
  {
    slug: "security",
    del: 5,
    tittel: "Security",
    vekt: 3,
    forelesning: "Lecture 12: Security",
    ospp: "OSPP Extra: Security",
    hailperin: [
      { side: 468, kapittel: "11.2 Security Objectives and Principles" },
      { side: 474, kapittel: "11.3 User Authentication" },
      { side: 485, kapittel: "11.5 Viruses and Worms" },
      { side: 435, kapittel: "9.6.3 Cryptography" },
      { side: 293, kapittel: "7.4 Representing Access Rights" },
    ],
    kjerne:
      "Security theory in the lecture rests on principals (users, programs, sysadmins), authorisation (who is permitted to do what), authentication (how do we know who the user is), encryption, and auditing (a record of who changed what). Hailperin defines a system as secure if it is designed, implemented and operated to reduce to an appropriate level the risk that it will fail to meet its owner's objectives, even in the face of adversaries; the classic objectives are confidentiality, integrity, availability and accountability. Authorisation is described by an access control matrix; in Unix each file has owner, group and world permissions, and a setuid program runs with the permissions of its owner. The principle of least privilege says each principal should get the least permission possible to do its work. Passwords should be stored as hashes with a random salt. Symmetric encryption shares one secret key; public-key encryption has a public and a private key per principal. In practice systems are broken through their weakest link, usually a bug: a buffer overflow lets attacker input overwrite other data on the stack, including the return address, and take control of the process. Defences such as stack canaries, ASLR and non-executable stacks raise the cost of an exploit, but only fixing the bug removes it.",
    stikkord: [
      "Building blocks: principals, authorisation, authentication, encryption, auditing",
      "Objectives: confidentiality, integrity, availability, accountability",
      "Authorisation: access control matrix · Unix owner/group/world · setuid runs as the owner",
      "Least privilege: give each principal only what it needs",
      "Passwords: stored as hash + random salt",
      "Encryption: symmetric (one shared key) vs public key (key pair per principal)",
      "Weakest link is usually a bug: buffer overflow → overwrite the return address",
      "Canary, ASLR, non-executable stack raise the cost · only fixing the bug removes it",
    ],
    begreper: [
      ["Authentication / authorisation", "Authentication: verifying who the user is. Authorisation: what that principal is permitted to do."],
      ["Confidentiality, integrity, availability, accountability", "Hailperin's four classes of security objectives (s. 470)."],
      ["Access control matrix", "For every protected resource, who may do what. Stored per object as an access control list (ACL) or per principal as capabilities."],
      ["setuid", "A program run with the permissions of the principal who owns/installed it, not the one who runs it."],
      ["Least privilege", "Each process should operate with only the authority it needs (Hailperin s. 472). Minimise code in the kernel and code run as root. Running a web server as root violates it (2025 Q11)."],
      ["Trusted computing base", "The set of software trusted to enforce the security policy."],
      ["Salt", "Random data hashed together with the password; foils precomputed password hash tables (rainbow tables) (2024 Q20)."],
      ["Symmetric key", "One shared secret key encrypts and decrypts (DES, IDEA, AES)."],
      ["Public key", "Key pairs. Encrypt with the receiver's public key for secrecy; with your private key for authentication (signature). For two parties to communicate secretly, both exchange public keys (2023 Q22)."],
      ["Message digest", "Cryptographic checksum (MD5, SHA) for integrity: infeasible to find two messages with the same digest."],
      ["Two-factor authentication", "Something you have (a smartcard with the private key) plus something you know (a PIN)."],
      ["Buffer overflow", "Writing past the end of a buffer. On the stack it can overwrite locals, the saved frame pointer and the return address; on the heap it can corrupt adjacent data and function pointers (2023 Q21)."],
      ["Return to libc / ROP", "Point the overwritten return address at existing code (system()) or chain short gadgets, which works even with a non-executable stack."],
      ["Stack canary", "A random value between the locals and the return address, checked before return (-fstack-protector); the program aborts with «stack smashing detected»."],
      ["ASLR", "Randomise the location of stack, heap, libraries and text; randomize_va_space = 2 randomises all of them."],
      ["Virus vs worm", "A virus modifies an existing program; a worm contacts a target system itself and exploits a vulnerability to copy and start itself (Hailperin s. 486)."],
    ],
    feller: [
      "gets is the insecure call (2025 Q19): it has no bound and was removed from C11. Use fgets(buf, sizeof buf, stdin).",
      "Defences raise the cost but do not fix the bug. Canary: stops a plain return-address overwrite. ASLR: makes return-to-libc and ROP harder by hiding addresses. Neither helps if the overflow only changes a local variable.",
      "The variable layout on the stack is chosen by the compiler; in the exercise buf sits below b and a, so 14 'A's set b = 0x41414141.",
      "Hashing a password is not encryption: the system never needs to recover it, only compare hashes.",
      "Salt does not protect weak passwords against a targeted guess; it stops precomputed tables and reveals nothing about reuse across users.",
      "Encrypting with your private key gives authenticity, not secrecy: anyone with the public key can read it.",
    ],
    funksjoner: [
      ["gets(3)", "Never use. The man page warns that it cannot be used safely."],
      ["fgets(3)", "char *fgets(char *s, int size, FILE *stream); reads at most size − 1 characters."],
      ["setuid(2)", "Change the effective user id."],
    ],
    kode: {
      tittel: "buffo.c (security exercise)",
      kode: `#include <stdio.h>
char *gets(char *s);   /* glibc no longer declares it */

int main(void) {
    int a = 0;
    char buf[10];
    int b = 0;
    gets(buf);         /* no bounds check */
    printf("a=%d, b=%d\\n", a, b);
}`,
    },
    eksamen: [
      ["2023 Q21 (9 p)", "Consequences of an attacker-controlled buffer overflow on the stack and on the heap; describe one mitigation."],
      ["2023 Q22 (2 p)", "Asymmetric encryption: both parties exchange public keys."],
      ["2024 Q7, Q20 (4 p)", "ASLR; salting protects against rainbow tables."],
      ["2025 Q11, Q19 (4 p)", "What is not least privilege; the insecure call in a buffer overflow example."],
    ],
    svar: "For buffer overflows, separate the stack case (return address → control of execution) from the heap case (adjacent data, function pointers). For a mitigation, name it and say what it does and does not stop.",
  },
];

export const finnTema = (slug: string) => temaer.find((t) => t.slug === slug);
