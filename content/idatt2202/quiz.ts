// Quiz for IDATT2202, på engelsk som eksamen. Tre typer som speiler eksamensformatet (ca. 40/30/30):
//  - "mc": flervalg. alternativer[0] er riktig; UI-et stokker. Nøyaktig ett riktig svar.
//  - "fasit": auto-rettet med eksakt fasit i ett eller flere felt (tall, adresse, output). svar[0] er fasiten som vises;
//    resten er godtatte varianter. Sammenligningen normaliserer mellomrom, store/små bokstaver og desimalkomma.
//  - "langsvar": studenten skriver selv og sammenligner med modellsvar og vurderingskriterier.
// `sjekk` sier hvordan scripts/verifiser-idatt2202.mjs regner ut fasiten (C-kode kjøres i Docker med gcc/glibc).
// Kjør: node scripts/verifiser-idatt2202.mjs  og  node scripts/sjekk-quiz.mjs idatt2202

export type Tabell = { [indeks: number]: number | null | Tabell };

export type Sjekk =
  /** Kompiler og kjør `kode` med gcc -Wall -Wextra -Werror -std=c17 -pthread. Felt 0 = stdout, eller antall linjer. */
  | { type: "c"; tell?: "linjer" }
  /** Page replacement, ett felt per policy: antall page faults. */
  | { type: "side"; refs: string; rammer: number; pol: ("FIFO" | "LRU" | "MIN" | "CLOCK")[] }
  /** CPU-scheduling. Jobber: [navn, ankomst, lengde, prioritet (lavere tall = høyere prioritet)]. Ett felt per `ut`.
   *  respons = første kjøring − ankomst, turnaround = ferdig − ankomst, vent = turnaround − lengde (snitt over jobbene),
   *  rekkefolge = jobbene i kjørerekkefølge (sammenslått), ferdig:X = ferdigtidspunkt for jobb X. */
  | {
      type: "sched";
      pol: "FIFO" | "SJF" | "SRTF" | "RR" | "PRIO";
      jobber: [string, number, number, number?][];
      q?: number;
      ut: ("respons" | "turnaround" | "vent" | "rekkefolge" | `ferdig:${string}`)[];
    }
  /** Paging: oversett virtuelle adresser (hex). Enkeltnivå: tabell VPN → PFN (null/mangler = ugyldig).
   *  Flernivå: nivaBits gir antall VPN-bits per nivå, og tabell er nøstet (indeks → undertabell → … → PFN). */
  | {
      type: "adr";
      sideBytes: number;
      tabell: Tabell;
      nivaBits?: number[];
      adresser: string[];
      hexSiffer: number;
      /** Teksten for en ugyldig adresse. Standard: "page fault". */
      ugyldig?: string;
    }
  /** JS-uttrykk, ett per felt. For enkel aritmetikk (bits, tabellstørrelser, FFS/FAT). */
  | { type: "regn"; verdier: string[] }
  /** Banker's algorithm. ut: "trygg" = yes/no, "forst" = den eneste tråden som kan fullføre først (feiler hvis flere kan). */
  | { type: "banker"; tilgjengelig: number[]; allokert: number[][]; maks: number[][]; ut: ("trygg" | "forst")[] };

type Felles = {
  id: string;
  /** Tema-slug. */
  kapittel: string;
  sporsmal: string;
  /** C-kode som vises under spørsmålet. */
  kode?: string;
  /** Tabell; første rad er overskrift. */
  tabell?: string[][];
  forklaring: string;
};

export type Flervalg = Felles & { type: "mc"; alternativer: [riktig: string, ...feil: string[]]; mono?: boolean };
export type Fasit = Felles & {
  type: "fasit";
  felt: { etikett: string; svar: string[]; linjer?: number }[];
  sjekk?: Sjekk;
  /** Poeng i eksamensmodus. Standard: 2 per felt. */
  poeng?: number;
};
export type Langsvar = Felles & {
  type: "langsvar";
  modellsvar: string;
  /** C-kode i modellsvaret. Vises med farging og kompileres av verifiseringsscriptet. */
  modellkode?: string;
  kriterier: string[];
  poeng: number;
};
export type QuizSporsmal = Flervalg | Fasit | Langsvar;

export const quiz: QuizSporsmal[] = [
  // ───────────── process-api ─────────────
  {
    id: "pa-fork-retur",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "What does fork() return in the child process when it succeeds?",
    alternativer: ["0", "The child's own pid", "The parent's pid", "−1"],
    forklaring:
      "fork returns 0 in the child and the child's pid in the parent, so both can tell who they are. −1 means fork failed (and then there is no child). The child can get its own pid with getpid() and the parent's with getppid().",
  },
  {
    id: "pa-exec-retur",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "When does execvp() return to the code that called it?",
    alternativer: [
      "Only if it fails to start the new program",
      "When the new program has finished running",
      "Immediately, while the new program runs alongside",
      "Never, not even when the program is missing",
    ],
    forklaring:
      "exec replaces the program in the current process. On success the old code is gone, so there is nothing to return to. That is why perror and exit(1) are placed right after the call: they only run if exec failed, for example because the program was not found. Waiting for the program is what the parent's wait does.",
  },
  {
    id: "pa-wait-straks",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "A child has already exited when the parent calls wait(). What happens?",
    alternativer: [
      "wait returns at once and reaps the zombie child",
      "wait blocks until another child is created",
      "wait returns −1, since the child is already gone",
      "wait blocks forever, because the exit was missed",
    ],
    forklaring:
      "An exited child stays a zombie until the parent collects its exit status, so the exit is not lost. wait then returns at once with that child's pid. This is the lecture's question «Can UNIX wait() ever return immediately?». wait returns −1 only when the caller has no children left.",
  },
  {
    id: "pa-execvp-path",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "The minimal shell from the exercise calls execve(line, args, environ). Typing ls fails, while /bin/ls works. Why?",
    alternativer: [
      "execve needs a full path; execvp searches PATH",
      "execve can only start programs owned by root",
      "execve needs the environment to contain ls",
      "execve cannot run a program that takes arguments",
    ],
    forklaring:
      "execve is the raw system call and takes a path to the file. ls is not a path, so the kernel returns ENOENT («No such file or directory»). execvp and execlp search the directories in PATH first, which is the extra step the exercise asks you to find in man execve.",
  },
  {
    id: "pa-minne",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "Inside a function, a program does char *p = malloc(256); Where do p itself and the 256 bytes live?",
    alternativer: [
      "p on the stack, the 256 bytes on the heap",
      "Both p and the 256 bytes on the heap",
      "p on the heap, the 256 bytes on the stack",
      "Both p and the 256 bytes on the stack",
    ],
    forklaring:
      "p is a local variable, so it is on the stack and disappears when the function returns. malloc allocates dynamic memory on the heap, which lives until free. Forgetting this gives memory leaks (heap) or dangling pointers (returning the address of a stack variable).",
  },
  {
    id: "pa-to-kopier",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "Two copies of the same program run at the same time. What can the OS share between them?",
    alternativer: [
      "The program's instructions (code)",
      "The program's heap",
      "The program's stack",
      "The program's global variables (data)",
    ],
    forklaring:
      "Each copy needs its own static data, heap and stack, because they change independently. The code is read-only and identical, so the OS reuses the first copy (2024 Q5). The lecture's staticVar example shows it: two instances each have their own staticVar.",
  },
  {
    id: "pa-dup2",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "A child calls dup2(fd, 1) before execvp, where fd is an open file. What is the effect?",
    alternativer: [
      "The program's standard output goes to the file",
      "The program's standard input is read from the file",
      "The file is copied to file descriptor fd + 1",
      "The file is closed and replaced by stdout",
    ],
    forklaring:
      "dup2(oldfd, newfd) makes newfd refer to the same open file as oldfd. Descriptor 1 is stdout, so everything the program writes to stdout ends up in the file. Descriptors survive exec, which is how a shell implements cmd > file. For < file the shell uses dup2(fd, 0).",
  },
  {
    id: "pa-pipe-eof",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "When does read() on the read end of a pipe return 0?",
    alternativer: [
      "When every write end of the pipe has been closed",
      "When the pipe is empty at the moment of the call",
      "When the writer process calls wait()",
      "When the buffer passed to read is full",
    ],
    forklaring:
      "0 means end of file. For a pipe that happens only when the pipe is empty and no process holds a write end any more. While some write end is open, read on an empty pipe blocks. Forgetting to close the unused write end in the reader is a classic reason why a pipe program hangs.",
  },
  {
    id: "pa-zombie",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "What is a zombie process?",
    alternativer: [
      "A child that has exited but not been waited for",
      "A child whose parent exited before the child did",
      "A process that is stuck waiting for a lock",
      "A process that was stopped with SIGSTOP",
    ],
    forklaring:
      "The kernel keeps an exited child's exit status until the parent calls wait. Until then the child is a zombie: it no longer runs, but still occupies an entry in the process table. A child whose parent exits first is an orphan; it is adopted by init, which reaps it.",
  },
  {
    id: "pa-argc",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "A program is started as ./prog 3 \"Hello world\". What are argc and argv[1]?",
    mono: true,
    alternativer: ['argc = 3, argv[1] = "3"', 'argc = 2, argv[1] = "3"', 'argc = 3, argv[1] = "Hello"', "argc = 4, argv[1] = 3"],
    forklaring:
      "argv[0] is the program name, argv[1] = \"3\" and argv[2] = \"Hello world\" (the quotes keep it as one argument), so argc = 3. All arguments are strings: \"3\" must be converted with atoi or strtol before it can be used as a number, as in 2025 Q23.",
  },
  {
    id: "pa-forkbombe",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "How can the operating system protect itself against a fork bomb (while (1) fork();)?",
    alternativer: [
      "Limit the number of processes per user in fork",
      "Make fork run the child before the parent",
      "Let the child share the parent's address space",
      "Kill any process that calls fork in a loop",
    ],
    forklaring:
      "Every new process needs the fork system call, so the kernel can refuse it when the user has too many processes (ulimit -u, RLIMIT_NPROC). Then fork returns −1 instead of exhausting the process table and memory (2023 Q9). The kernel cannot tell a loop of forks from a legitimate server.",
  },
  {
    id: "pa-createprocess",
    kapittel: "process-api",
    type: "mc",
    sporsmal: "What is the main difference between starting a program with fork + exec on Linux and CreateProcess on Windows?",
    alternativer: [
      "fork copies the parent; CreateProcess loads the image from disk",
      "CreateProcess keeps the process control block in user space",
      "fork + exec does not need a process control block in the kernel",
      "Only the name differs; both make exactly the same steps",
    ],
    forklaring:
      "fork makes a copy of the parent's process image, and exec then loads the new program into it. CreateProcess creates a new process and reads the executable from disk in one call (2025 Q14). Both create a PCB in the kernel.",
  },
  {
    id: "pa-tell-fork3",
    kapittel: "process-api",
    type: "fasit",
    sporsmal: "How many lines does this program print?",
    kode: `#include <stdio.h>
#include <unistd.h>

int main(void) {
    fork();
    fork();
    fork();
    printf("hi\\n");
    return 0;
}`,
    felt: [{ etikett: "Number of lines", svar: ["8"] }],
    sjekk: { type: "c", tell: "linjer" },
    forklaring: "Each fork doubles the number of processes: 1 → 2 → 4 → 8. All eight run printf, so «hi» is printed 8 times. In general n forks in a row give 2ⁿ processes, the original included.",
  },
  {
    id: "pa-tell-fork-og",
    kapittel: "process-api",
    type: "fasit",
    sporsmal: "How many processes print x (the original included)?",
    kode: `#include <stdio.h>
#include <sys/types.h>
#include <unistd.h>

int main(void) {
    pid_t a = fork();
    if (a > 0)
        fork();
    printf("x\\n");
    return 0;
}`,
    felt: [{ etikett: "Number of lines with x", svar: ["3"] }],
    sjekk: { type: "c", tell: "linjer" },
    forklaring:
      "The first fork gives two processes. Only the parent (a > 0) forks again, so there is one more: the original, its first child and its second child. All three print x. The first child skips the if because a == 0 there.",
  },
  {
    id: "pa-tell-loop",
    kapittel: "process-api",
    type: "fasit",
    sporsmal: "How many lines does this program print, and how many of them are 1?",
    kode: `#include <stdio.h>
#include <unistd.h>

int main(void) {
    for (int i = 0; i < 2; i++) {
        fork();
        printf("%d\\n", i);
    }
    return 0;
}`,
    felt: [
      { etikett: "Total number of lines", svar: ["6"] },
      { etikett: "Lines that are 1", svar: ["4"] },
    ],
    sjekk: { type: "regn", verdier: ["2 + 4", "4"] },
    forklaring:
      "Round i = 0: the fork makes 2 processes, and both print 0. Round i = 1: each of those forks again, so 4 processes print 1. Total 2 + 4 = 6 lines. The children continue the loop from where fork returned; they do not start from i = 0.",
  },
  {
    id: "pa-buffer-fork",
    kapittel: "process-api",
    type: "fasit",
    sporsmal: "What does this program print? (stdout is a terminal.)",
    kode: `#include <stdio.h>
#include <unistd.h>

int main(void) {
    printf("A");
    fork();
    printf("B\\n");
    return 0;
}`,
    felt: [{ etikett: "Output", svar: ["AB\nAB"], linjer: 2 }],
    sjekk: { type: "c" },
    forklaring:
      "stdout is line-buffered on a terminal, so «A» without a newline is still in the stdio buffer in user memory when fork runs. The buffer is copied into the child, and both processes then add «B\\n» and flush. A is printed twice even though printf(\"A\") ran once. fflush(stdout) before fork prevents it.",
  },
  {
    id: "pa-variabel",
    kapittel: "process-api",
    type: "fasit",
    sporsmal: "What does this program print?",
    kode: `#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    int x = 10;
    pid_t pid = fork();
    if (pid == 0) {
        x += 5;
        printf("child %d\\n", x);
        return 0;
    }
    wait(NULL);
    x -= 5;
    printf("parent %d\\n", x);
    return 0;
}`,
    felt: [{ etikett: "Output", svar: ["child 15\nparent 5"], linjer: 2 }],
    sjekk: { type: "c" },
    forklaring:
      "The child gets its own copy of x, so its x += 5 gives 15 and does not affect the parent. The parent still has 10 and subtracts 5. wait makes the parent wait for the child, so the child's line always comes first.",
  },
  {
    id: "pa-exitstatus",
    kapittel: "process-api",
    type: "fasit",
    sporsmal: "What does this program print? (stdout is a terminal. Careful.)",
    kode: `#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    int status;
    for (int i = 1; i <= 3; i++) {
        pid_t pid = fork();
        if (pid == 0)
            exit(i * 2);
        waitpid(pid, &status, 0);
        printf("%d ", WEXITSTATUS(status));
    }
    printf("\\n");
    return 0;
}`,
    felt: [{ etikett: "Output (one line)", svar: ["2 2 4 2 4 6"] }],
    sjekk: { type: "c" },
    forklaring:
      "The parent prints \"2 \", \"4 \" and \"6 \" without a newline, so they wait in the stdio buffer. The second child is forked with \"2 \" in its copy of the buffer, and the third with \"2 4 \". exit() flushes stdio buffers, so the children print what they inherited: \"2 \" then \"2 4 \", and finally the parent prints \"2 4 6 \\n\". _exit(i * 2) in the child, or fflush(stdout) before fork, would give just 2 4 6.",
  },
  {
    id: "pa-exec-utskrift",
    kapittel: "process-api",
    type: "fasit",
    sporsmal: "What does this program print? (stdout is a terminal; echo is found in PATH.)",
    kode: `#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    printf("start\\n");
    pid_t pid = fork();
    if (pid == 0) {
        execlp("echo", "echo", "hello", (char *)NULL);
        printf("exec failed\\n");
        exit(1);
    }
    wait(NULL);
    printf("done\\n");
    return 0;
}`,
    felt: [{ etikett: "Output", svar: ["start\nhello\ndone"], linjer: 3 }],
    sjekk: { type: "c" },
    forklaring:
      "start is printed (and flushed by the newline) before fork. The child replaces itself with echo, which prints hello; «exec failed» is never reached. The parent waits for the child, so done comes last.",
  },
  {
    id: "pa-pipe",
    kapittel: "process-api",
    type: "fasit",
    sporsmal: "What does this program print?",
    kode: `#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    int fd[2];
    char buf[32];
    pipe(fd);
    if (fork() == 0) {
        close(fd[1]);
        ssize_t n = read(fd[0], buf, sizeof buf - 1);
        buf[n] = '\\0';
        printf("child got %zd bytes: %s\\n", n, buf);
        return 0;
    }
    close(fd[0]);
    write(fd[1], "ping", strlen("ping"));
    close(fd[1]);
    wait(NULL);
    printf("parent done\\n");
    return 0;
}`,
    felt: [{ etikett: "Output", svar: ["child got 4 bytes: ping\nparent done"], linjer: 2 }],
    sjekk: { type: "c" },
    forklaring:
      "fd[1] is the write end and fd[0] the read end. The parent writes the 4 bytes of \"ping\" (strlen does not count the '\\0'). The child blocks in read until data arrives, then prints. The parent waits for the child before printing its own line.",
  },
  {
    id: "pa-workers",
    kapittel: "process-api",
    type: "fasit",
    sporsmal: "How many lines does this program print? Is the order of the worker lines always the same?",
    kode: `#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    for (int i = 0; i < 4; i++) {
        if (fork() == 0) {
            printf("worker %d\\n", i);
            exit(0);
        }
    }
    while (wait(NULL) > 0)
        ;
    printf("all done\\n");
    return 0;
}`,
    felt: [
      { etikett: "Number of lines", svar: ["5"] },
      { etikett: "Same order every run? (yes/no)", svar: ["no"] },
    ],
    sjekk: { type: "regn", verdier: ["4 + 1", "'no'"] },
    forklaring:
      "Only the parent continues the loop, because each child exits right after printing. That gives 4 children and 4 worker lines, plus «all done» = 5. The children run concurrently, so the scheduler decides the order of the worker lines. «all done» is always last: wait returns −1 only when there are no children left.",
  },
  {
    id: "pa-l-forkloop",
    kapittel: "process-api",
    type: "langsvar",
    sporsmal:
      "Describe the output of the program below. Will the output always be the same? If yes, state why. If not, state why not. How many processes exist in total, and which of them prints?",
    kode: `#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    for (int i = 0; i < 4; i++) {
        pid_t f = fork();
        if (f == 0) {
            printf("Child %d reporting\\n", i);
            exit(i);
        }
    }
    wait(NULL);
    return 0;
}`,
    modellsvar:
      "The parent runs the loop four times and forks one child per iteration (f == 0 only in the child). Each child prints «Child i reporting» with its own value of i (0, 1, 2, 3) and exits immediately with exit(i), so the children do not continue the loop and do not fork. In total there are 5 processes: the parent and 4 children. The parent prints nothing. Example output:\nChild 0 reporting\nChild 1 reporting\nChild 3 reporting\nChild 2 reporting\nThe output is not always the same: the four children run concurrently and the kernel's scheduler decides which runs first, so the order of the lines can differ between runs. The set of lines is always the same. Note that wait(NULL) only waits for one child; the parent may exit before all children have printed, but each child still prints its line.",
    kriterier: [
      "Only the children print; the parent prints nothing",
      "Each child prints its own i (0–3) and exits, so it does not fork further",
      "5 processes in total (parent + 4 children)",
      "The order is not deterministic, because the scheduler decides which child runs first",
      "The same four lines appear every time (only the order varies)",
    ],
    poeng: 10,
    forklaring: "Same structure as 2024 Q21 with the corrected condition f == 0.",
  },
  {
    id: "pa-l-shell",
    kapittel: "process-api",
    type: "langsvar",
    sporsmal:
      "A shell runs every command with fork followed by exec in the child and wait in the parent. Why does it not just call exec directly? What would go wrong if the parent did not call wait?",
    modellsvar:
      "exec replaces the program of the process that calls it. If the shell called exec directly, the shell itself would be replaced by the command and would be gone when the command finished. fork first creates a copy of the shell; the copy (child) calls exec and becomes the command, while the original shell lives on. The split also lets the child set things up between fork and exec, for example redirecting stdin/stdout with dup2 or setting up pipes, without affecting the shell. The parent calls wait to block until the command has finished, so the prompt is not printed while the command is still writing output, and to collect the child's exit status. Without wait the output would be interleaved with the next prompt, and finished children would remain zombies until the shell exits (then init reaps them).",
    kriterier: [
      "exec replaces the calling process, so the shell would disappear",
      "fork creates a child that becomes the command, and the shell survives",
      "Between fork and exec the child can redirect I/O (dup2, pipes)",
      "wait blocks until the command finishes, so output and prompt do not mix",
      "Without wait, exited children stay zombies (exit status not collected)",
    ],
    poeng: 6,
    forklaring: "The question is the exercise's «why use fork + exec rather than calling exec directly?».",
  },
  {
    id: "pa-l-forkbombe",
    kapittel: "process-api",
    type: "langsvar",
    sporsmal: "Write a fork bomb in C. What is the expected consequence of running it, and what can the operating system do to guard against it?",
    modellkode: `#include <unistd.h>

int main(void) {
    while (1)
        fork();
}`,
    modellsvar:
      "The parent and every child keep calling fork in an endless loop, with no exec, so the number of processes doubles again and again. The system is quickly overwhelmed: the process table fills up, memory and CPU are exhausted, and the machine becomes unresponsive. Because fork is a system call, the kernel can control it: a maximum number of processes per user (for example ulimit -u / RLIMIT_NPROC, or a cgroup pids limit) makes fork fail with −1 when the limit is reached, so the bomb cannot take down the whole system.",
    kriterier: [
      "Correct C: fork called repeatedly in an endless loop",
      "Each process (parent and children) keeps forking: exponential growth",
      "Consequence: process table, memory and CPU exhausted; system unresponsive",
      "Defence: per-user process limit (ulimit, RLIMIT_NPROC or cgroups)",
      "Why it works: fork is a system call the kernel can refuse",
    ],
    poeng: 10,
    forklaring: "2023 Q9 asked exactly this (5 + 3 + 2 points).",
  },
  // ───────────── threads ─────────────
  {
    id: "th-abstraksjon",
    kapittel: "threads",
    type: "mc",
    sporsmal: "Which statement describes the thread abstraction in the course?",
    alternativer: [
      "Each thread runs on its own virtual processor with unpredictable, variable speed",
      "Each thread runs on its own virtual processor with a fixed, predictable speed",
      "One sequence of instructions gets the illusion of running on several processors",
      "A thread is a process that has no control block of its own in kernel memory",
    ],
    forklaring:
      "The abstraction is an infinite number of processors where threads execute with variable speed, so a program must work with any schedule (2023 Q13, 2025 Q9). «Predictable speed» is exactly the assumption you may not make. A thread does have kernel state (a TCB); it shares the process's address space.",
  },
  {
    id: "th-delt",
    kapittel: "threads",
    type: "mc",
    sporsmal: "Which of these is private to each thread in a process?",
    alternativer: ["Its stack and registers", "The heap and its data", "The global variables", "The open file descriptors"],
    forklaring:
      "Threads in a process share code, globals, heap and open files. Each thread has its own stack (local variables, return addresses) and its own registers, saved in the thread control block when it is not running. A pointer to a local variable can still be passed to another thread, because the stacks live in the same address space.",
  },
  {
    id: "th-yield",
    kapittel: "threads",
    type: "mc",
    sporsmal: "What does it mean that a thread yields?",
    alternativer: [
      "It gives up the CPU so that another thread can run",
      "It terminates and returns a value to its joiner",
      "It is created in a paused state until started",
      "It is interrupted by the timer at the end of its slice",
    ],
    forklaring:
      "Yield is a voluntary context switch: the thread stays ready but lets the scheduler run another thread (2024 Q12, 2025 Q7). Being interrupted by the timer is an involuntary switch. Ending and returning a value is thread_exit/join.",
  },
  {
    id: "th-kooperativ",
    kapittel: "threads",
    type: "mc",
    sporsmal: "What is a cooperative thread?",
    alternativer: [
      "A thread that itself yields to let other threads run",
      "A thread that works with other threads on shared data",
      "A thread that must be interrupted to give up the CPU",
      "A thread that is scheduled by the kernel, not a library",
    ],
    forklaring:
      "Cooperative multithreading relies on threads calling yield (2025 Q16). With preemptive multithreading the timer interrupts the thread instead. Sharing data has nothing to do with the word: both kinds share the address space.",
  },
  {
    id: "th-fordel",
    kapittel: "threads",
    type: "mc",
    sporsmal: "What is a main benefit of using threads instead of processes for concurrency?",
    alternativer: [
      "Threads are cheaper to create and switch",
      "Threads execute their instructions faster",
      "Threads need no memory for stack or heap",
      "Threads do not need to belong to a process",
    ],
    forklaring:
      "A new thread only needs a TCB and a stack; it shares the address space, so no page tables or file tables have to be copied (2024 Q11). The instructions run at the same speed. Every thread needs a stack and belongs to a process.",
  },
  {
    id: "th-wrapper",
    kapittel: "threads",
    type: "mc",
    sporsmal: "You write a wrapper start_thread() around pthread_create() that takes only one parameter. What should it be?",
    alternativer: [
      "A pointer to the function the thread should run",
      "A pointer to an empty thread control block",
      "A callback that signals when the thread has finished",
      "The address of a variable for the thread handle",
    ],
    forklaring:
      "Without the start function there is nothing for the thread to run, so that is the one argument that cannot be defaulted (2023 Q14). The wrapper can keep the pthread_t itself and pass NULL for attributes and argument. The TCB is created by the library and kernel, not passed in.",
  },
  {
    id: "th-join-rekkefolge",
    kapittel: "threads",
    type: "mc",
    sporsmal: "main creates t1, t2 and t3, then joins them in the order t3, t2, t1. What does the join order decide?",
    alternativer: [
      "Only the order in which main waits",
      "That t3 runs first and t1 last",
      "That t3 finishes before t2 and t1",
      "That the threads start in reverse order",
    ],
    forklaring:
      "Join only blocks the caller until that thread has finished. The scheduler decides when each thread runs and finishes; if t1 finishes first, its join later returns at once. This is the challenge in threading exercise 1.1.5.",
  },
  {
    id: "th-main-retur",
    kapittel: "threads",
    type: "mc",
    sporsmal: "main creates two threads and returns from main without joining them. What happens to the threads?",
    alternativer: [
      "They are terminated, because the whole process exits",
      "They keep running until they finish on their own",
      "They become zombie threads that init joins later",
      "main's return blocks until both threads have finished",
    ],
    forklaring:
      "Returning from main calls exit, which ends the process and with it every thread. That is why main joins its threads before returning. (Calling pthread_exit in main instead lets the other threads continue.)",
  },
  {
    id: "th-gronne",
    kapittel: "threads",
    type: "mc",
    sporsmal: "What is a drawback of user-level (green) threads compared with kernel threads?",
    alternativer: [
      "They cannot run in parallel on several cores",
      "Every thread switch requires a system call",
      "They cannot share memory with each other",
      "They cannot be preempted by any mechanism at all",
    ],
    forklaring:
      "Green threads are switched by a library inside one single-threaded process, so the kernel sees one thread and runs it on one core. Their advantage is the opposite of option 2: switching needs no system call. Preemption is possible through a timer signal (upcall).",
  },
  {
    id: "th-clone",
    kapittel: "threads",
    type: "mc",
    sporsmal: "On Linux both fork() and pthread_create() end in a clone system call. What is the difference?",
    alternativer: [
      "pthread_create asks to share address space and files",
      "fork passes flags to share address space and files",
      "pthread_create clones only the stack of the caller",
      "fork uses clone3, pthread_create uses the old clone",
    ],
    forklaring:
      "clone takes flags that say what the new task shares with its creator. fork is essentially clone with no sharing flags, so the child gets a copy of everything. pthread_create passes flags to share the address space, file descriptors and signal handlers (threading exercise 2).",
  },
  {
    id: "th-maks-trader",
    kapittel: "threads",
    type: "mc",
    sporsmal:
      "In the lecture's threadHello, main creates 10 threads in a loop and then joins them in order. Thread 5 prints «Hello». What is the maximum number of threads (main included) that can exist at that moment?",
    alternativer: ["11", "10", "6", "2"],
    forklaring:
      "If main has created all 10 threads and none has exited yet, there are 10 + main = 11. The minimum is 2: threads 0–4 may have finished and 6–9 may not be created yet, but main and thread 5 must exist.",
  },
  {
    id: "th-mulig-utskrift",
    kapittel: "threads",
    type: "mc",
    mono: true,
    sporsmal: "Which output is possible for this program?",
    kode: `#include <stdio.h>
#include <pthread.h>

void *say(void *arg) {
    printf("%s\\n", (char *)arg);
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, say, "A");
    pthread_create(&b, NULL, say, "B");
    printf("M\\n");
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("end\\n");
    return 0;
}`,
    alternativer: ["B M A end", "A B end M", "M A end B", "A end B M"],
    forklaring:
      "A, B and M can come in any order, because the two threads and main run concurrently. end is always last: main prints it only after joining both threads, and M is printed before the joins. Every option with end before something else is impossible.",
  },
  {
    id: "th-fork-vs-trad",
    kapittel: "threads",
    type: "fasit",
    sporsmal: "What does this program print?",
    kode: `#include <stdio.h>
#include <pthread.h>
#include <sys/types.h>
#include <sys/wait.h>
#include <unistd.h>

int shared = 0;

void *inc(void *arg) {
    (void)arg;
    shared++;
    return NULL;
}

int main(void) {
    pid_t pid = fork();
    if (pid == 0) {
        shared++;
        return 0;
    }
    wait(NULL);
    printf("after fork: %d\\n", shared);

    pthread_t t;
    pthread_create(&t, NULL, inc, NULL);
    pthread_join(t, NULL);
    printf("after thread: %d\\n", shared);
    return 0;
}`,
    felt: [{ etikett: "Output", svar: ["after fork: 0\nafter thread: 1"], linjer: 2 }],
    sjekk: { type: "c" },
    forklaring:
      "The child increments its own copy of shared, so the parent still sees 0. The thread runs in the same address space, so its increment is visible to main after the join. This is the point of threading exercise 2: processes copy, threads share.",
  },
  {
    id: "th-returverdi",
    kapittel: "threads",
    type: "fasit",
    sporsmal: "What does this program print?",
    kode: `#include <stdio.h>
#include <pthread.h>

void *squares(void *arg) {
    long n = (long)arg;
    long sum = 0;
    for (long i = 1; i <= n; i++)
        sum += i * i;
    return (void *)sum;
}

int main(void) {
    pthread_t t;
    void *ret;
    pthread_create(&t, NULL, squares, (void *)10L);
    pthread_join(t, &ret);
    printf("%ld\\n", (long)ret);
    return 0;
}`,
    felt: [{ etikett: "Output", svar: ["385"] }],
    sjekk: { type: "c" },
    forklaring:
      "The argument 10 travels as a void * and is cast back to long. The thread returns 1² + 2² + … + 10² = 385 cast to void *, pthread_join stores it in ret, and main casts it back. Returning the value itself (not a pointer to a local variable) is safe.",
  },
  {
    id: "th-delsummer",
    kapittel: "threads",
    type: "fasit",
    sporsmal: "What does this program print?",
    kode: `#include <stdio.h>
#include <pthread.h>

#define N 4
long partial[N];

void *work(void *arg) {
    long id = (long)arg;
    for (long i = id * 25 + 1; i <= (id + 1) * 25; i++)
        partial[id] += i;
    return NULL;
}

int main(void) {
    pthread_t t[N];
    for (long i = 0; i < N; i++)
        pthread_create(&t[i], NULL, work, (void *)i);
    long total = 0;
    for (int i = 0; i < N; i++) {
        pthread_join(t[i], NULL);
        total += partial[i];
    }
    printf("partial[1] = %ld\\n", partial[1]);
    printf("total = %ld\\n", total);
    return 0;
}`,
    felt: [
      { etikett: "Value printed for partial[1]", svar: ["950"] },
      { etikett: "Value printed for total", svar: ["5050"] },
    ],
    sjekk: { type: "regn", verdier: ["(26 + 50) * 25 / 2", "100 * 101 / 2"] },
    forklaring:
      "Thread id sums id·25 + 1 … (id + 1)·25, so thread 1 sums 26 … 50 = (26 + 50)·25/2 = 950. Each thread writes only its own slot, so no lock is needed, and main reads a slot only after joining that thread. The four ranges cover 1 … 100, so total = 5050.",
  },
  {
    id: "th-exitverdi",
    kapittel: "threads",
    type: "fasit",
    sporsmal: "What does this program print?",
    kode: `#include <stdio.h>
#include <pthread.h>

#define NTHREADS 3
pthread_t threads[NTHREADS];

void *go(void *n) {
    pthread_exit((void *)(100 + (long)n));
}

int main(void) {
    for (long i = 0; i < NTHREADS; i++)
        pthread_create(&threads[i], NULL, go, (void *)i);
    for (long i = 0; i < NTHREADS; i++) {
        void *exitValue;
        pthread_join(threads[i], &exitValue);
        printf("Thread %ld returned with %ld\\n", i, (long)exitValue);
    }
    printf("Main thread done.\\n");
    return 0;
}`,
    felt: [
      {
        etikett: "Output",
        svar: ["Thread 0 returned with 100\nThread 1 returned with 101\nThread 2 returned with 102\nMain thread done."],
        linjer: 4,
      },
    ],
    sjekk: { type: "c" },
    forklaring:
      "The lecture's threadHello without the Hello lines. The «returned» lines always come in order, because main prints them itself and joins thread 0, then 1, then 2. The values are 100 + i, passed through pthread_exit and read by pthread_join. (The «Hello from thread» lines in the lecture version can come in any order, since the threads print them.)",
  },
  {
    id: "th-l-skriv",
    kapittel: "threads",
    type: "langsvar",
    sporsmal:
      "Write a small C program with pthreads that starts one thread which computes the sum of the even numbers from 2 to 500 and returns the result as its exit value. main waits for the thread and prints the result. Use the correct pthread function names.",
    modellkode: `#include <stdio.h>
#include <pthread.h>

void *even_sum(void *arg) {
    (void)arg;
    long sum = 0;
    for (long i = 2; i <= 500; i += 2)
        sum += i;
    pthread_exit((void *)sum);
}

int main(void) {
    pthread_t t;
    void *ret;
    if (pthread_create(&t, NULL, even_sum, NULL) != 0) {
        fprintf(stderr, "could not create thread\\n");
        return 1;
    }
    pthread_join(t, &ret);
    printf("Sum: %ld\\n", (long)ret);   /* 62750 */
    return 0;
}`,
    modellsvar:
      "The thread function has the signature void *f(void *). The sum is returned through pthread_exit as a void * and read back by pthread_join, then cast to long for printing. Checking the return value of pthread_create is good practice but was not required for full points in 2023.",
    kriterier: [
      "#include <pthread.h> and a start function with signature void *f(void *)",
      "pthread_create(&t, NULL, f, arg) with the arguments in the right order",
      "The thread returns the value with pthread_exit((void *)sum) or return (void *)sum",
      "pthread_join(t, &ret) in main before the value is used",
      "Correct cast back from void * when printing (62750)",
    ],
    poeng: 10,
    forklaring: "Same pattern as 2023 Q11 (sum of 1–1000). Compiled and run: it prints Sum: 62750.",
  },
  {
    id: "th-l-trad-vs-prosess",
    kapittel: "threads",
    type: "langsvar",
    sporsmal: "Compare threads and processes. What do threads in the same process share, what is private, and when would you choose processes instead of threads?",
    modellsvar:
      "A process is an instance of a program with its own address space and rights; a thread is a single execution sequence that is separately schedulable. Threads in one process share the code, global variables, heap and open files, so they can communicate through memory without system calls. Each thread has its own stack and registers (kept in its TCB). Threads are cheaper to create and switch between, because no address space has to be copied or changed. The cost is that every shared variable must be synchronised, and a bug in one thread (a wild pointer, a crash) takes down the whole process. Processes are isolated from each other: one can crash without affecting the other, and they can run with different privileges. Choose processes when isolation or different rights matter (a shell starting programs, a browser tab per process), and threads when the tasks share a lot of data and need to be cheap (a server handling many connections, parallel computation).",
    kriterier: [
      "Shared: code, globals, heap, open files",
      "Private: stack and registers (TCB)",
      "Threads are cheaper to create and switch (no new address space)",
      "Shared data needs synchronisation; a crash affects the whole process",
      "Processes give isolation (and separate privileges); a sensible example of when to choose each",
    ],
    poeng: 6,
    forklaring: "Combines the lecture's definitions with threading exercise 2 (fork vs threads).",
  },
  // ───────────── synchronisation ─────────────
  {
    id: "sy-race",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "What is a race condition?",
    alternativer: [
      "The result depends on how the threads interleave",
      "Two threads wait for each other forever",
      "A thread waits indefinitely while others make progress",
      "Several threads compete for the same CPU core",
    ],
    forklaring:
      "That is the lecture's definition. Two threads waiting for each other forever is deadlock; waiting indefinitely is starvation. Competing for a core is just scheduling and gives no wrong result by itself.",
  },
  {
    id: "sy-kritisk",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "Ten threads each compute a partial sum in a local variable and then add it to a global sum. What is the minimal critical section?",
    alternativer: [
      "The single statement sum = sum + localsum",
      "The whole loop that computes the partial sum",
      "The whole thread function, from start to return",
      "No critical section is needed, since each thread has its own range",
    ],
    forklaring:
      "Only the read-modify-write of the shared variable needs mutual exclusion. The local loop touches only local variables, so locking it would just serialise the threads and remove the speed-up (2023 Q12). Without any lock, two threads can read the same old sum and one update is lost.",
  },
  {
    id: "sy-while",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "Why must pthread_cond_wait be called in a while loop that tests the condition, not in an if?",
    alternativer: [
      "The condition may be false again when the thread runs",
      "pthread_cond_wait returns immediately the first time",
      "A while loop releases the mutex, while an if does not",
      "The compiler may remove the call if it is inside an if",
    ],
    forklaring:
      "With Mesa semantics signal only moves the waiter to the ready list. Before it reacquires the lock, another thread may have taken the item or changed the state, and spurious wakeups are allowed. The while loop re-checks. The mutex is released by pthread_cond_wait itself, not by the loop.",
  },
  {
    id: "sy-mesa",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "What characterises Mesa semantics for condition variables?",
    alternativer: [
      "The signaller keeps the lock; the waiter runs later",
      "The waiter gets the lock and the CPU at once",
      "A signal is remembered until a thread calls wait",
      "The waiter keeps the lock while it is sleeping",
    ],
    forklaring:
      "Mesa: the signaller keeps the lock and the processor, and the woken thread runs later, so it must re-check (while loop). Hoare: the waiter gets the lock and CPU immediately and the signaller gets them back afterwards. A remembered signal is how a semaphore behaves, not a condition variable.",
  },
  {
    id: "sy-cv-hukommelse",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "Thread A calls signal on a condition variable when no thread is waiting. Later thread B calls wait. What happens to B?",
    alternativer: [
      "B blocks, because the earlier signal was lost",
      "B returns at once, because the signal was stored",
      "B gets an error, because a signal was missed",
      "B wakes A, which then signals again",
    ],
    forklaring:
      "Condition variables are memoryless: a signal with no waiter is a no-op. That is why the shared state (a flag or counter) must be checked under the lock before waiting. A semaphore, by contrast, remembers V operations in its value.",
  },
  {
    id: "sy-semafor-las",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "Under what condition can a semaphore be used as a lock (mutex)?",
    alternativer: ["When it is initialised to 1", "When it is initialised to 0", "When it is initialised to 2", "When it is initialised to the number of threads"],
    forklaring:
      "With value 1 the first P takes it to 0 and the next P blocks until V, which is mutual exclusion (2025 Q5). Initialised to 0 it is used to wait for an event (signalling). A value n > 1 lets n threads in at once, like the emptySlots semaphore of the bounded buffer.",
  },
  {
    id: "sy-barriere",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "What is a memory barrier?",
    alternativer: [
      "An instruction that prevents reordering of memory accesses across it",
      "An instruction that forces reordering of memory accesses across it",
      "A region of memory that no thread is allowed to access",
      "A memory reference that can never be satisfied",
    ],
    forklaring:
      "Compilers and CPUs reorder memory operations (write buffering, optimisations). A barrier makes all operations before it complete before any after it start (2024 Q13). The spinlock release in the lecture is lockValue = FREE followed by memorybarrier().",
  },
  {
    id: "sy-multikjerne",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "Which synchronisation problem is unique to multicore systems compared with a single core?",
    alternativer: [
      "Lock contention can become much greater",
      "There are no atomic read-modify-write instructions",
      "A spinlock can never be released safely",
      "Memory barriers are not supported",
    ],
    forklaring:
      "On a multicore, several threads really run at the same time and fight over the same lock and cache lines (2024 Q14). Atomic instructions and barriers exist on multicores; they are what make locks work there. Disabling interrupts, the uniprocessor trick, no longer gives mutual exclusion, since it only affects the current core.",
  },
  {
    id: "sy-avbrudd",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "Why is disabling interrupts not enough to implement a lock on a multiprocessor?",
    alternativer: [
      "It only affects one core; other cores keep running threads",
      "Interrupts cannot be disabled by the kernel on a multiprocessor",
      "It makes the lock too slow, but it is still correct",
      "Disabling interrupts also disables the cache coherence protocol",
    ],
    forklaring:
      "CLI/STI only affect the current CPU, so another core can enter the critical section at the same time. Multiprocessor locks therefore use an atomic read-modify-write instruction (test-and-set, compare-and-swap) in a spinlock, and disable interrupts in addition when the kernel must not be interrupted while holding it.",
  },
  {
    id: "sy-spinlas",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "When is a spinlock a good choice?",
    alternativer: [
      "When the lock is held only for a very short time",
      "When the lock is held while waiting for disk I/O",
      "When there is only one core and many threads",
      "When the critical section may call sleep()",
    ],
    forklaring:
      "A spinning thread burns CPU while it waits, which only pays off if the holder releases quickly, as in the kernel's scheduler and lock implementations. Holding it across I/O or sleep wastes a core for a long time, and on one core the spinner can even prevent the holder from running.",
  },
  {
    id: "sy-dobbel-las",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "A thread calls pthread_mutex_lock(&lock) twice in a row on a default mutex. What happens?",
    alternativer: [
      "The thread blocks forever on a lock it already holds",
      "The second call returns at once, since it owns the lock",
      "The mutex is released by the second call",
      "The program crashes with a segmentation fault",
    ],
    forklaring:
      "A default mutex is not recursive: the second lock waits for the lock to be released, but the only thread that could release it is waiting (self-deadlock, synchronisation exercise 1.5). A PTHREAD_MUTEX_RECURSIVE mutex counts acquisitions instead.",
  },
  {
    id: "sy-teller",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "counter starts at 0. Two threads each execute counter++ once, without a lock. Which final values are possible?",
    alternativer: ["1 or 2", "Only 2", "0, 1 or 2", "Only 1"],
    forklaring:
      "counter++ is a load, an add and a store. If the two threads interleave, both can load 0 and both store 1, so one update is lost. If one finishes before the other starts, the result is 2. 0 is impossible, because at least one store of 1 or 2 happens.",
  },
  {
    id: "sy-bounded-rekkefolge",
    kapittel: "synchronisation",
    type: "mc",
    sporsmal: "In the semaphore bounded buffer, put() does emptySlots.P(); mutex.P(); … Why must the order not be mutex.P(); emptySlots.P(); ?",
    alternativer: [
      "A producer could sleep on a full buffer holding the mutex",
      "Semaphores must always be taken in alphabetical order",
      "mutex.P() would then decrement emptySlots by mistake",
      "The consumer would then read the same item twice",
    ],
    forklaring:
      "If the buffer is full, emptySlots.P() blocks. Holding the mutex at that point stops every consumer from getting in to remove an item, so the producer waits forever: a deadlock. Waiting for a slot first and then taking the mutex keeps the critical section short and safe.",
  },
  {
    id: "sy-las-teller",
    kapittel: "synchronisation",
    type: "fasit",
    sporsmal: "What does this program print?",
    kode: `#include <stdio.h>
#include <pthread.h>

#define THREADS 4
#define ROUNDS 100000

long counter = 0;
pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

void *work(void *arg) {
    (void)arg;
    for (int i = 0; i < ROUNDS; i++) {
        pthread_mutex_lock(&lock);
        counter++;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t t[THREADS];
    for (int i = 0; i < THREADS; i++)
        pthread_create(&t[i], NULL, work, NULL);
    for (int i = 0; i < THREADS; i++)
        pthread_join(t[i], NULL);
    printf("counter = %ld\\n", counter);
    return 0;
}`,
    felt: [{ etikett: "Output", svar: ["counter = 400000"] }],
    sjekk: { type: "c" },
    forklaring:
      "Every increment happens under the lock, so no update is lost: 4 × 100000 = 400000 on every run. Remove the lock and the result is usually lower and different from run to run (synchronisation exercise 1.6).",
  },
  {
    id: "sy-pingpong",
    kapittel: "synchronisation",
    type: "fasit",
    sporsmal: "What does this program print? (Note that letters is created first.)",
    kode: `#include <stdio.h>
#include <pthread.h>

pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t c = PTHREAD_COND_INITIALIZER;
int turn = 0;   /* 0: numbers, 1: letters */

void *numbers(void *arg) {
    (void)arg;
    for (int i = 1; i <= 3; i++) {
        pthread_mutex_lock(&m);
        while (turn != 0)
            pthread_cond_wait(&c, &m);
        printf("%d ", i);
        turn = 1;
        pthread_cond_broadcast(&c);
        pthread_mutex_unlock(&m);
    }
    return NULL;
}

void *letters(void *arg) {
    (void)arg;
    for (char ch = 'a'; ch <= 'c'; ch++) {
        pthread_mutex_lock(&m);
        while (turn != 1)
            pthread_cond_wait(&c, &m);
        printf("%c ", ch);
        turn = 0;
        pthread_cond_broadcast(&c);
        pthread_mutex_unlock(&m);
    }
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&b, NULL, letters, NULL);
    pthread_create(&a, NULL, numbers, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("\\n");
    return 0;
}`,
    felt: [{ etikett: "Output (one line)", svar: ["1 a 2 b 3 c"] }],
    sjekk: { type: "c" },
    forklaring:
      "turn starts at 0, so letters waits even if it runs first. The threads then strictly alternate: each prints, hands the turn over and broadcasts. Creation order does not matter, because the while loops test the shared state. Same idea as cond.c from the synchronisation exercises.",
  },
  {
    id: "sy-handoff",
    kapittel: "synchronisation",
    type: "fasit",
    sporsmal: "In which order are the lines printed? Write the output.",
    kode: `#include <stdio.h>
#include <pthread.h>

pthread_mutex_t lock_a = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t cond_a = PTHREAD_COND_INITIALIZER;
int ready_a = 0;
pthread_mutex_t lock_b = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t cond_b = PTHREAD_COND_INITIALIZER;
int ready_b = 0;

void *first(void *arg) {
    (void)arg;
    printf("first: start\\n");
    pthread_mutex_lock(&lock_a);
    ready_a = 1;
    pthread_cond_signal(&cond_a);
    pthread_mutex_unlock(&lock_a);

    pthread_mutex_lock(&lock_b);
    while (!ready_b)
        pthread_cond_wait(&cond_b, &lock_b);
    pthread_mutex_unlock(&lock_b);
    printf("first: end\\n");
    return NULL;
}

void *second(void *arg) {
    (void)arg;
    pthread_mutex_lock(&lock_a);
    while (!ready_a)
        pthread_cond_wait(&cond_a, &lock_a);
    pthread_mutex_unlock(&lock_a);
    printf("second: got a\\n");

    pthread_mutex_lock(&lock_b);
    ready_b = 1;
    printf("second: set b\\n");
    pthread_cond_signal(&cond_b);
    pthread_mutex_unlock(&lock_b);
    return NULL;
}

int main(void) {
    pthread_t t1, t2;
    pthread_create(&t2, NULL, second, NULL);
    pthread_create(&t1, NULL, first, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("main: done\\n");
    return 0;
}`,
    felt: [
      {
        etikett: "Output",
        svar: ["first: start\nsecond: got a\nsecond: set b\nfirst: end\nmain: done"],
        linjer: 5,
      },
    ],
    sjekk: { type: "c" },
    forklaring:
      "second cannot pass its first wait until first has printed «start» and set ready_a. second prints «set b» while holding lock_b, before first can leave its wait (first needs ready_b and lock_b). So the order is fixed even though second is created first. main prints last after both joins. 2025 Q21 (8 points) was this type of hand-off with two mutex/condvar pairs.",
  },
  {
    id: "sy-semafor-signal",
    kapittel: "synchronisation",
    type: "fasit",
    sporsmal: "What does this program print?",
    kode: `#include <stdio.h>
#include <pthread.h>
#include <semaphore.h>

sem_t done;
int result = 0;

void *worker(void *arg) {
    (void)arg;
    result = 42;
    printf("worker: result set\\n");
    sem_post(&done);
    return NULL;
}

int main(void) {
    pthread_t t;
    sem_init(&done, 0, 0);
    pthread_create(&t, NULL, worker, NULL);
    sem_wait(&done);
    printf("main: result = %d\\n", result);
    pthread_join(t, NULL);
    sem_destroy(&done);
    return 0;
}`,
    felt: [{ etikett: "Output", svar: ["worker: result set\nmain: result = 42"], linjer: 2 }],
    sjekk: { type: "c" },
    forklaring:
      "The semaphore starts at 0, so sem_wait blocks until the worker has posted. Even if the worker posts before main reaches sem_wait, the post is remembered in the value (unlike a condition variable signal), so main never misses it.",
  },
  {
    id: "sy-semafor-spor",
    kapittel: "synchronisation",
    type: "fasit",
    sporsmal:
      "A semaphore starts with value 2. Five threads then call, in this order: P, P, P, V, P. Use the lecture's implementation (V wakes a waiter if there is one, otherwise it increments the value). What is the semaphore's value afterwards, and how many threads are waiting?",
    felt: [
      { etikett: "Value", svar: ["0"] },
      { etikett: "Number of waiting threads", svar: ["1"] },
    ],
    sjekk: { type: "regn", verdier: ["0", "1"] },
    forklaring:
      "P: 2 → 1. P: 1 → 0. P: value is 0, so the thread waits (1 waiter). V: there is a waiter, so it is woken and the value stays 0. P: value 0, so this thread waits. End: value 0, one waiting thread.",
  },
  {
    id: "sy-l-kritisk",
    kapittel: "synchronisation",
    type: "langsvar",
    sporsmal:
      "Eight threads each count how many numbers in their own part of a large array are prime, and every thread adds its count to a global variable total. 1) Describe the minimum critical section. 2) Which synchronisation mechanism would you use, and where would you place it? 3) What can go wrong without it?",
    modellsvar:
      "1) Only the update of the shared variable is a critical section. Each thread counts primes in its own part into a local variable (on its own stack, so no synchronisation is needed), and then does total = total + localcount once.\n2) A mutex (pthread_mutex_t) around that single statement: pthread_mutex_lock(&lock); total += localcount; pthread_mutex_unlock(&lock); The counting loop stays outside the lock, so the threads still run in parallel. (A semaphore initialised to 1 works the same way; an atomic add would also do.)\n3) total += localcount is a read, an add and a write. Without the lock two threads can both read the same old total and both write back, so one thread's count is lost. The result would then sometimes be too small, and differ between runs.",
    kriterier: [
      "Critical section = only the read-modify-write of the shared total",
      "The work on each part uses a local variable outside the lock",
      "Mutex (or semaphore = 1) with lock/unlock right around the update",
      "Locking the whole loop works but removes the parallelism",
      "Without it: lost updates because += is not atomic; wrong and varying result",
    ],
    poeng: 10,
    forklaring: "Same structure as 2023 Q12 (5 + 5 points).",
  },
  {
    id: "sy-l-buffer",
    kapittel: "synchronisation",
    type: "langsvar",
    sporsmal:
      "Explain how a bounded buffer (producer/consumer) is implemented with one lock and two condition variables. Why does each wait sit in a while loop, and why must the lock be held when calling wait and signal?",
    modellsvar:
      "The buffer has a fixed size MAX, a lock and two condition variables. get(): acquire the lock; while the buffer is empty, wait on the condition variable for «not empty»; take the item; signal «not full»; release the lock. put(): acquire the lock; while the buffer is full (tail − front == MAX), wait on «not full»; insert the item; signal «not empty»; release the lock.\nWait is in a while loop because with Mesa semantics signal only puts the waiter on the ready list. When it finally reacquires the lock, another thread may already have taken the item (or filled the slot), and spurious wakeups are allowed, so the condition must be tested again.\nThe lock must be held because the condition variable protects shared state: testing the state and going to sleep must be atomic. wait atomically releases the lock and sleeps, and reacquires it before returning. If the thread tested the state, released the lock and then waited, a signal could arrive in between and be lost, because condition variables are memoryless.",
    kriterier: [
      "Lock around every access to the buffer state",
      "get waits while empty and signals «not full»; put waits while full and signals «not empty»",
      "while, not if: Mesa semantics and spurious wakeups; the state may have changed",
      "wait atomically releases the lock and reacquires it when woken",
      "Holding the lock prevents a lost wakeup between test and wait (CVs are memoryless)",
    ],
    poeng: 8,
    forklaring: "Built on the lecture's bounded buffer and its rules for condition variables.",
  },
  // ───────────── address-translation ─────────────
  {
    id: "at-tlb",
    kapittel: "address-translation",
    type: "mc",
    sporsmal: "What does the TLB store?",
    alternativer: [
      "Recent translations from virtual page to frame",
      "Recently used data from main memory",
      "The complete page table of the running process",
      "The pages that were recently written to disk",
    ],
    forklaring:
      "The translation lookaside buffer is a small hardware cache of page-table entries, so most translations avoid walking the page table in memory (2025 Q6). Caching data is the job of the L1/L2/L3 caches. The full page table is far too large for the TLB.",
  },
  {
    id: "at-base-bound",
    kapittel: "address-translation",
    type: "mc",
    sporsmal: "Which problem with base and bound does paging solve?",
    alternativer: [
      "Each process needs one contiguous block of memory",
      "A process can read memory outside its own region",
      "The kernel cannot run with base and bound in use",
      "Every translation needs a lookup in a large table",
    ],
    forklaring:
      "With base and bound the whole process must sit in one contiguous block, which gives external fragmentation and makes it hard to grow the heap and stack. Paging splits memory into fixed-size frames that can be placed anywhere. Base and bound does protect processes (the bound check), and it is fast: just an add and a compare, no table.",
  },
  {
    id: "at-segmentering",
    kapittel: "address-translation",
    type: "mc",
    sporsmal: "What does the hardware hold for each process with segmentation?",
    alternativer: [
      "An array of base and bound pairs, one per segment",
      "A single base and bound pair for the whole process",
      "One page-table entry for each fixed-size page",
      "A hash table from virtual to physical addresses",
    ],
    forklaring:
      "Segmentation generalises base and bound: the top bits of the address choose a segment, and each segment (code, data, heap, stack) has its own base and bound (2024 Q18). A single pair is plain base and bound; one entry per fixed-size page is paging.",
  },
  {
    id: "at-delt-segment",
    kapittel: "address-translation",
    type: "mc",
    sporsmal: "With segmentation, which segment is typically marked read-only and shared between processes running the same program?",
    alternativer: ["The code segment", "The heap segment", "The stack segment", "The data segment"],
    forklaring:
      "Instructions do not change while the program runs, so several processes can point their code segment at the same physical memory (2024 Q19). Heap, stack and data are written to and must be private per process (or shared copy-on-write).",
  },
  {
    id: "at-flerniva",
    kapittel: "address-translation",
    type: "mc",
    sporsmal: "Why do 32- and 64-bit systems use multi-level page tables?",
    alternativer: [
      "They only need tables for the parts of memory in use",
      "They make every translation faster than a single-level table",
      "They remove the need for a TLB in the processor",
      "They let a page be larger than a physical frame",
    ],
    forklaring:
      "A single-level table needs an entry for every virtual page, even unused ones: 2²⁰ entries for 32 bits and 4 KiB pages. With several levels, a missing upper-level entry covers a large unused region with no lower table. The price is more memory accesses per translation, which is why the TLB matters even more.",
  },
  {
    id: "at-kontekstbytte",
    kapittel: "address-translation",
    type: "mc",
    sporsmal: "The kernel switches from process A to process B. What must happen to the TLB?",
    alternativer: [
      "It is flushed, or entries are tagged with a process ID",
      "Nothing, because the TLB stores physical addresses only",
      "It is written back to A's page table in memory",
      "It is copied into B's process control block",
    ],
    forklaring:
      "The same virtual page number means different frames in A and B. Without flushing, B could use A's translations. Modern CPUs avoid a full flush by tagging entries with an address-space ID, so each entry only matches the right process.",
  },
  {
    id: "at-cow",
    kapittel: "address-translation",
    type: "mc",
    sporsmal: "How does copy-on-write make fork cheap?",
    alternativer: [
      "Parent and child share pages read-only until a write",
      "The child gets an empty address space that is filled on demand",
      "The parent's pages are copied in the background after fork",
      "Only the stack is copied; the heap is shared for writing",
    ],
    forklaring:
      "fork only copies the page table and marks all pages read-only in both processes. A write causes a protection fault, and only then does the kernel copy that one page and make it writable. Pages that are never written are never copied, and for fork + exec almost nothing is copied.",
  },
  {
    id: "at-fragmentering",
    kapittel: "address-translation",
    type: "mc",
    sporsmal: "Which kind of fragmentation does paging still have?",
    alternativer: [
      "Internal fragmentation in the last page of a region",
      "External fragmentation between the allocated frames",
      "Fragmentation of the TLB into unused entries",
      "None, because all frames are the same size",
    ],
    forklaring:
      "All frames are equal, so any free frame can be used and there is no external fragmentation. But memory is allocated in whole pages, so on average half of the last page of each region is wasted: internal fragmentation.",
  },
  {
    id: "at-utenfor",
    kapittel: "address-translation",
    type: "mc",
    sporsmal: "A process accesses an address beyond the bound of its segment. What happens?",
    alternativer: [
      "The hardware raises an exception and the kernel takes over",
      "The access silently wraps around to the start of the segment",
      "The hardware extends the segment to fit the address",
      "The access goes to physical memory without translation",
    ],
    forklaring:
      "The bound check happens in hardware on every access. A violation traps to the kernel, which on UNIX usually sends SIGSEGV to the process (segmentation fault). The kernel may grow a segment, for example the stack, but that is a software decision after the trap.",
  },
  {
    id: "at-bits",
    kapittel: "address-translation",
    type: "fasit",
    sporsmal:
      "A system has 24-bit virtual addresses and 1 KiB pages, and uses a single-level page table. How many bits is the offset, how many entries does the page table have, and how many bytes is the virtual address space?",
    felt: [
      { etikett: "Offset bits", svar: ["10"] },
      { etikett: "Page-table entries", svar: ["16384", "2^14", "16k", "16 k"] },
      { etikett: "Address space (bytes)", svar: ["16777216", "2^24", "16m", "16 mib", "16 mb"] },
    ],
    sjekk: { type: "regn", verdier: ["Math.log2(1024)", "2 ** 24 / 1024", "2 ** 24"] },
    forklaring:
      "1 KiB = 2¹⁰ bytes, so 10 offset bits. The other 24 − 10 = 14 bits are the page number, which gives 2¹⁴ = 16384 entries. The address space is 2²⁴ bytes = 16 MiB.",
  },
  {
    id: "at-oversett-4k",
    kapittel: "address-translation",
    type: "fasit",
    sporsmal:
      "Virtual addresses are 16 bits and pages are 4 KiB. Translate each virtual address to a physical address with the page table below. Write the answer in hex (0x…), or page fault if the page is not valid. Pages not in the table are invalid.",
    tabell: [
      ["VPN", "PFN", "Valid"],
      ["0x0", "0x3", "1"],
      ["0x1", "0x9", "1"],
      ["0x2", "–", "0"],
      ["0x5", "0xC", "1"],
      ["0x7", "0x1", "1"],
      ["0xA", "0x4", "1"],
    ],
    felt: [
      { etikett: "0x1ABC", svar: ["0x9ABC"] },
      { etikett: "0x7004", svar: ["0x1004"] },
      { etikett: "0x2123", svar: ["page fault"] },
      { etikett: "0xA0FE", svar: ["0x40FE"] },
      { etikett: "0x3000", svar: ["page fault"] },
    ],
    sjekk: {
      type: "adr",
      sideBytes: 4096,
      tabell: { 0: 0x3, 1: 0x9, 2: null, 5: 0xc, 7: 0x1, 10: 0x4 },
      adresser: ["1ABC", "7004", "2123", "A0FE", "3000"],
      hexSiffer: 4,
    },
    forklaring:
      "4 KiB = 2¹² bytes gives 12 offset bits, which is exactly the last three hex digits. So the first hex digit is the VPN: replace it with the PFN and keep the offset. 0x1ABC: VPN 1 → PFN 9 → 0x9ABC. 0x2123: VPN 2 is invalid. 0x3000: VPN 3 is not in the table, so it is invalid too.",
  },
  {
    id: "at-oversett-1k",
    kapittel: "address-translation",
    type: "fasit",
    sporsmal:
      "Virtual addresses are 15 bits and pages are 1 KiB. Translate each address with the page table below. Write the answer in hex with four digits (0x….), or page fault.",
    tabell: [
      ["VPN (decimal)", "PFN", "Valid"],
      ["3", "–", "0"],
      ["6", "0x13", "1"],
      ["31", "0x2A", "1"],
    ],
    felt: [
      { etikett: "0x1A57", svar: ["0x4E57"] },
      { etikett: "0x0C10", svar: ["page fault"] },
      { etikett: "0x7FFF", svar: ["0xABFF"] },
    ],
    sjekk: { type: "adr", sideBytes: 1024, tabell: { 3: null, 6: 0x13, 31: 0x2a }, adresser: ["1A57", "0C10", "7FFF"], hexSiffer: 4 },
    forklaring:
      "1 KiB gives 10 offset bits, which do not line up with hex digits, so go via binary. 0x1A57 = 001 1010 0101 0111: the top 5 bits 00110 = 6 are the VPN and the offset is 10 0101 0111 = 0x257. PFN 0x13 shifted 10 bits is 0x4C00, and 0x4C00 + 0x257 = 0x4E57. 0x0C10 has VPN 3, which is invalid. 0x7FFF has VPN 31 and offset 0x3FF: 0x2A × 0x400 + 0x3FF = 0xABFF.",
  },
  {
    id: "at-oversett-2niva",
    kapittel: "address-translation",
    type: "fasit",
    sporsmal:
      "A 32-bit system uses a two-level page table. The top 8 bits index the first level, the next 8 bits index the second level, and the last 16 bits are the offset. Translate the addresses. Write the physical address with 8 hex digits (0x……..), or invalid.",
    tabell: [
      ["First level", "Second-level table"],
      ["0x00", "0x00 → 0x1000, 0x02 → 0xA0B0"],
      ["0x01", "– (invalid)"],
      ["0x02", "0x01 → 0x00C3, 0x07 → 0x7777"],
    ],
    felt: [
      { etikett: "0x00021234", svar: ["0xA0B01234"] },
      { etikett: "0x02078000", svar: ["0x77778000"] },
      { etikett: "0x0201FFFF", svar: ["0x00C3FFFF"] },
      { etikett: "0x01000010", svar: ["invalid"] },
    ],
    sjekk: {
      type: "adr",
      sideBytes: 2 ** 16,
      nivaBits: [8, 8],
      tabell: { 0: { 0: 0x1000, 2: 0xa0b0 }, 2: { 1: 0x00c3, 7: 0x7777 } },
      adresser: ["00021234", "02078000", "0201FFFF", "01000010"],
      hexSiffer: 8,
      ugyldig: "invalid",
    },
    forklaring:
      "Split each address into 2 + 2 + 4 hex digits. 0x00|02|1234: first level 0x00, second-level entry 0x02 → frame 0xA0B0, so 0xA0B01234. 0x02|07|8000 → 0x7777 → 0x77778000. 0x01|00|0010: the first-level entry 0x01 has no second-level table, so the address is invalid. Same method as 2024 Q24.",
  },
  {
    id: "at-flerniva-storrelse",
    kapittel: "address-translation",
    type: "fasit",
    sporsmal:
      "32-bit addresses, 4 KiB pages and 4-byte page-table entries. A two-level table splits the 20-bit page number into 10 + 10 bits. 1) How many entries are in each table? 2) A process uses only one page: how many KiB do its page tables take in total? 3) How many MiB would a single-level table take?",
    felt: [
      { etikett: "Entries per table", svar: ["1024", "2^10"] },
      { etikett: "Two-level, one page used (KiB)", svar: ["8"] },
      { etikett: "Single-level (MiB)", svar: ["4"] },
    ],
    sjekk: { type: "regn", verdier: ["2 ** 10", "2 * 1024 * 4 / 1024", "2 ** 20 * 4 / 2 ** 20"] },
    forklaring:
      "10 bits give 2¹⁰ = 1024 entries. With one page in use the process needs the top-level table and one second-level table: 2 × 1024 × 4 B = 8 KiB. A single-level table always needs all 2²⁰ entries: 2²⁰ × 4 B = 4 MiB, whether the pages are used or not.",
  },
  {
    id: "at-eat",
    kapittel: "address-translation",
    type: "fasit",
    sporsmal:
      "A TLB lookup takes 1 ns and a memory access 100 ns. The page table has one level, and the TLB hit rate is 95 %. What is the effective time of one memory access, in ns?",
    felt: [{ etikett: "Effective access time (ns)", svar: ["106"] }],
    sjekk: { type: "regn", verdier: ["0.95 * (1 + 100) + 0.05 * (1 + 100 + 100)"] },
    forklaring:
      "Hit: TLB + the access itself = 101 ns. Miss: TLB + one access to read the page-table entry + the access = 201 ns. Weighted: 0.95 × 101 + 0.05 × 201 = 95.95 + 10.05 = 106 ns. A common mistake is to forget the extra memory access on a miss.",
  },
  {
    id: "at-l-oversettelse",
    kapittel: "address-translation",
    type: "langsvar",
    sporsmal:
      "Describe step by step what happens when a process reads from a virtual address on a system with paging and a TLB. Include what happens on a TLB miss and when the page-table entry is invalid.",
    modellsvar:
      "1) The CPU splits the virtual address into a virtual page number (VPN) and an offset. 2) The MMU looks up the VPN in the TLB. On a hit it gets the physical frame number (PFN) and the permission bits directly. 3) On a TLB miss the hardware (or the kernel, on some architectures) walks the page table in memory, starting at the page-table base register of the current process, and finds the entry for the VPN. If it is valid, the translation is put into the TLB. 4) The permissions are checked (for example a write to a read-only page). 5) The physical address is PFN followed by the unchanged offset, and the access goes to memory (through the caches). If the entry is invalid or the permissions do not allow the access, the hardware raises an exception and the kernel takes over. For a page that is on disk (or copy-on-write) the kernel fixes it, updates the page table and restarts the instruction; for an illegal address it sends SIGSEGV to the process.",
    kriterier: [
      "Split into VPN and offset; the offset is not translated",
      "TLB lookup first; a hit gives the PFN directly",
      "Miss: page-table walk in memory, then the TLB is updated",
      "Physical address = PFN + offset; permission bits are checked",
      "Invalid entry or violation: exception to the kernel (page fault or SIGSEGV)",
    ],
    poeng: 8,
    forklaring: "Combines the lecture's figure of the paging hardware with the TLB lookup.",
  },
  {
    id: "at-l-seg-paging",
    kapittel: "address-translation",
    type: "langsvar",
    sporsmal: "Compare segmentation and paging. Discuss fragmentation, sharing between processes and the size of the translation tables.",
    modellsvar:
      "Segmentation divides the address space into a few variable-sized segments (code, data, heap, stack), each with its own base and bound. Paging divides it into many fixed-size pages that map to frames of the same size.\nFragmentation: segments of different sizes leave holes between them in physical memory (external fragmentation), and growing a segment may require moving it. Paging has no external fragmentation, since any free frame fits, but it wastes part of the last page (internal fragmentation).\nSharing: both can share memory. With segmentation a whole segment, typically code, is shared by pointing two segment tables at the same base. With paging sharing happens per page, which is finer-grained and also enables copy-on-write after fork.\nTable size: a segment table has only a few entries and fits in registers. A page table has one entry per page, which is large for big address spaces; this is why multi-level tables and a TLB are needed. Many systems combine the two (paged segmentation, or multi-level paging).",
    kriterier: [
      "Segmentation: few variable-sized segments with base and bound; paging: fixed-size pages and frames",
      "Segmentation gives external fragmentation; paging gives internal",
      "Sharing: whole segments vs individual pages (copy-on-write)",
      "Segment table is small; page tables are large and need multi-level tables and a TLB",
    ],
    poeng: 8,
    forklaring: "Covers the lecture's comparison of the two schemes.",
  },
  // ───────────── caching-vm ─────────────
  {
    id: "cv-temporal",
    kapittel: "caching-vm",
    type: "mc",
    sporsmal: "What is temporal locality?",
    alternativer: [
      "Data used recently is likely to be used again soon",
      "Data near recently used data is likely to be used soon",
      "Data is cached for a fixed time and then discarded",
      "Data used at the same time is stored close together",
    ],
    forklaring:
      "Temporal locality is about time: the same item is reused (2025 Q1), like a loop counter. Nearby items being used soon is spatial locality, like walking through an array. Caches pay off because programs have both.",
  },
  {
    id: "cv-romlig",
    kapittel: "caching-vm",
    type: "mc",
    sporsmal: "A loop reads a[0], a[1], a[2], … in order. Why do larger cache lines (blocks) help here?",
    alternativer: [
      "The next elements come with the same miss: spatial",
      "Each element is read many times over: temporal",
      "The TLB can hold more translations per line",
      "Larger lines lower the cost of each memory access",
    ],
    forklaring:
      "Fetching a 64-byte line on a miss brings in the next elements too, so the following reads hit. That is spatial locality. Each element is read once, so temporal locality does not help here. The cost of a single miss actually goes up a little with larger lines.",
  },
  {
    id: "cv-belady",
    kapittel: "caching-vm",
    type: "mc",
    sporsmal: "Which replacement policy can get more page faults when it is given more frames (Belady's anomaly)?",
    alternativer: ["FIFO", "LRU", "MIN (optimal)", "None of them"],
    forklaring:
      "With FIFO the set of pages in memory with n + 1 frames is not always a superset of the set with n frames, so more frames can mean more faults. LRU and MIN are stack algorithms: the larger memory always holds what the smaller one holds, so they never get worse with more frames.",
  },
  {
    id: "cv-thrashing",
    kapittel: "caching-vm",
    type: "mc",
    sporsmal: "When does a system start thrashing?",
    alternativer: [
      "When the working sets together exceed physical memory",
      "When the TLB is flushed at every context switch",
      "When a process writes to a page that is shared copy-on-write",
      "When the disk is full and no swap space is left",
    ],
    forklaring:
      "If the pages the processes actively use do not fit in memory, every process keeps faulting on pages that were just evicted. The CPU waits for the disk nearly all the time. The cure is to run fewer processes (or add memory), not to add more processes to keep the CPU busy.",
  },
  {
    id: "cv-dirty",
    kapittel: "caching-vm",
    type: "mc",
    sporsmal: "What is the dirty bit in a page-table entry used for?",
    alternativer: [
      "Knowing whether the page must be written to disk before eviction",
      "Knowing whether the page has been used since the last clock sweep",
      "Knowing whether the page is allowed to be written to",
      "Knowing whether the page belongs to the kernel",
    ],
    forklaring:
      "The hardware sets the dirty (modified) bit on a write. A clean page can be dropped at once because the copy on disk is still correct; a dirty page must be written back first. The use bit (reference bit) is what the clock algorithm looks at, and write permission is a separate bit.",
  },
  {
    id: "cv-clock",
    kapittel: "caching-vm",
    type: "mc",
    sporsmal: "What does the clock algorithm approximate, and how?",
    alternativer: [
      "LRU, using a use bit that the hardware sets",
      "MIN, by predicting future accesses from a use bit",
      "FIFO, by cycling through the frames in a fixed order",
      "LRU, by keeping an exact timestamp for every page",
    ],
    forklaring:
      "Exact LRU needs to update a list or timestamp on every memory access, which is too expensive. Clock sweeps the frames; a page with use bit 1 gets a second chance (the bit is cleared), and the first page with use bit 0 is evicted. Recently used pages survive, roughly like LRU.",
  },
  {
    id: "cv-min",
    kapittel: "caching-vm",
    type: "mc",
    sporsmal: "Why is MIN (the optimal policy) not used by operating systems?",
    alternativer: [
      "It needs to know which pages will be used next",
      "It gets more page faults than LRU on typical programs",
      "It cannot be combined with a TLB in the processor",
      "It only works when every page has the same size",
    ],
    forklaring:
      "MIN evicts the page whose next use is furthest in the future, which gives the fewest faults possible. That needs knowledge of the future. It is used as a yardstick: how far from optimal is LRU or clock on a given reference string.",
  },
  {
    id: "cv-write-back",
    kapittel: "caching-vm",
    type: "mc",
    sporsmal: "What is the difference between a write-through and a write-back cache?",
    alternativer: [
      "Write-through updates memory on every write; write-back waits until eviction",
      "Write-back updates memory on every write; write-through waits until eviction",
      "Write-through caches only reads; write-back caches only writes",
      "Write-back skips the cache and writes straight to memory",
    ],
    forklaring:
      "Write-through keeps memory always up to date but sends every write onward. Write-back marks the block dirty and writes it once when it is evicted, which saves traffic when a block is written many times. Virtual memory is write-back: a page goes to disk only when a dirty page is evicted.",
  },
  {
    id: "cv-sidefeil",
    kapittel: "caching-vm",
    type: "mc",
    sporsmal: "A process touches a valid page that is currently on disk. What does the kernel do after the page fault trap?",
    alternativer: [
      "Get a frame, read the page in, update the table, restart",
      "Kill the process with SIGSEGV: the page is not in memory",
      "Read the page in, update the table, skip the instruction",
      "Let the process read the page itself with read(), then retry",
    ],
    forklaring:
      "Demand paging: the kernel picks a frame (evicting a page if needed), starts the disk read, runs other processes in the meantime, then marks the entry valid and restarts the instruction that faulted, which now succeeds. Skipping the instruction would lose the access. SIGSEGV is for invalid addresses, not for paged-out ones.",
  },
  {
    id: "cv-mmap",
    kapittel: "caching-vm",
    type: "mc",
    sporsmal: "What does mmap() of a file give a program?",
    alternativer: [
      "Memory whose pages are loaded from the file on demand",
      "A copy of the whole file read into the heap at once",
      "A file descriptor that reads the file in page-sized blocks",
      "A lock that stops other processes from changing the file",
    ],
    forklaring:
      "mmap maps the file into the address space. Reading the region causes page faults that load the right pages from the file, and with MAP_SHARED dirty pages are written back. The program uses ordinary pointers instead of read and write calls.",
  },
  {
    id: "cv-sider-3",
    kapittel: "caching-vm",
    type: "fasit",
    sporsmal: "Reference string A B C A D B E A C D, with 3 frames that start empty. How many page faults do MIN, FIFO and LRU give? (Count the first loads as faults.)",
    felt: [
      { etikett: "MIN", svar: ["6"] },
      { etikett: "FIFO", svar: ["8"] },
      { etikett: "LRU", svar: ["9"] },
    ],
    sjekk: { type: "side", refs: "A B C A D B E A C D", rammer: 3, pol: ["MIN", "FIFO", "LRU"] },
    forklaring:
      "Draw a table with one column per reference. MIN: on D evict C (used last of A, B, C), on E evict B, and so on: 6 faults. FIFO evicts in load order: 8. LRU does worse than FIFO here (9), because the string revisits pages just after they become least recently used. The exam often asks for exactly this table (2023 Q16, 2025 Q25).",
  },
  {
    id: "cv-belady-tall",
    kapittel: "caching-vm",
    type: "fasit",
    sporsmal:
      "Reference string A B C D A B E A B C D E. With 3 frames FIFO gives 9 page faults. How many page faults do FIFO and LRU give with 4 frames (starting empty)?",
    felt: [
      { etikett: "FIFO, 4 frames", svar: ["10"] },
      { etikett: "LRU, 4 frames", svar: ["8"] },
    ],
    sjekk: { type: "side", refs: "ABCDABEABCDE", rammer: 4, pol: ["FIFO", "LRU"] },
    forklaring:
      "FIFO gets 10 faults with 4 frames, one more than with 3: Belady's anomaly. LRU with 4 frames gets 8, fewer than its 10 with 3 frames, as a stack algorithm must.",
  },
  {
    id: "cv-clock-tall",
    kapittel: "caching-vm",
    type: "fasit",
    sporsmal:
      "Reference string 1 2 3 2 4 1 3 2 4 1, 3 frames, clock algorithm. Rules: frames are filled in order, the hand starts at frame 1, a page gets use bit 1 when it is loaded and when it is referenced, and after a replacement the hand moves to the next frame. How many page faults are there, and how many with LRU?",
    felt: [
      { etikett: "Clock", svar: ["6"] },
      { etikett: "LRU", svar: ["9"] },
    ],
    sjekk: { type: "side", refs: "1 2 3 2 4 1 3 2 4 1", rammer: 3, pol: ["CLOCK", "LRU"] },
    forklaring:
      "After 1 2 3 all use bits are 1. On 4 the hand clears all three bits, comes back to frame 1 and replaces page 1. On 1 the hand finds page 2 with bit 0 and replaces it. 3 is a hit. On 2 the hand again clears all bits and replaces 3. 4 and 1 are hits: 6 faults in total. LRU gets 9 here, so clock is not always worse than LRU.",
  },
  {
    id: "cv-eat",
    kapittel: "caching-vm",
    type: "fasit",
    sporsmal:
      "A memory access takes 100 ns. Handling a page fault (reading from disk) takes 8 ms. One access in 1000 causes a page fault. What is the effective access time in ns?",
    felt: [{ etikett: "Effective access time (ns)", svar: ["8099.9", "8100"] }],
    sjekk: { type: "regn", verdier: ["0.999 * 100 + 0.001 * 8000000"] },
    forklaring:
      "8 ms = 8 000 000 ns. 0.999 × 100 + 0.001 × 8 000 000 = 99.9 + 8000 = 8099.9 ns, about 80 times slower than without faults. Even a fault rate of 0.1 % ruins performance, which is why the working set must fit in memory. Watch the units: ms to ns is a factor of 10⁶.",
  },
  {
    id: "cv-l-sidefeil",
    kapittel: "caching-vm",
    type: "langsvar",
    sporsmal:
      "Describe what happens from the moment a process reads a page that has been evicted to disk until the read succeeds. Include the roles of the hardware, the kernel and the replacement policy.",
    modellsvar:
      "1) The process executes a load. The MMU finds no valid translation (TLB miss, then an invalid page-table entry) and raises a page fault exception; the CPU switches to kernel mode and runs the page fault handler. 2) The kernel checks that the address is legal for the process (otherwise SIGSEGV), and finds where on disk the page is stored. 3) It needs a free frame. If none is free, the replacement policy (for example clock, approximating LRU) chooses a victim. If the victim is dirty it is first written to disk; the victim's page-table entry is marked invalid and its TLB entry removed. 4) The kernel starts the disk read into the frame. The process is blocked, and the scheduler runs other processes in the meantime. 5) When the disk interrupt arrives, the kernel updates the page-table entry (valid, PFN), makes the process ready again, and on return from the exception the faulting instruction is restarted. This time the translation succeeds and the read completes.",
    kriterier: [
      "MMU finds an invalid entry and raises a page fault; trap to the kernel",
      "The kernel checks the address is legal and locates the page on disk",
      "Replacement policy picks a victim if no frame is free; a dirty victim is written back first",
      "Disk read; the process blocks and others run meanwhile",
      "Page table updated, then the instruction is restarted",
    ],
    poeng: 10,
    forklaring: "Follows the steps of demand paging in the virtual memory lecture.",
  },
  {
    id: "cv-l-policy",
    kapittel: "caching-vm",
    type: "langsvar",
    sporsmal: "Compare FIFO, LRU, MIN and clock as page replacement policies. Why is clock what real systems use?",
    modellsvar:
      "FIFO evicts the page that was loaded first. It is simple but ignores how pages are used, so a heavily used page can be evicted, and it suffers from Belady's anomaly (more frames can give more faults). MIN evicts the page whose next use is furthest in the future. It gives the fewest faults possible but needs knowledge of the future, so it is only a benchmark. LRU evicts the page that was used least recently, using the past as a guess for the future. It works well when programs have temporal locality and has no Belady anomaly, but it does badly on scans larger than memory, and an exact implementation would need to update a list or timestamp on every memory access, which is far too costly. Clock approximates LRU cheaply: the hardware only sets a use bit, and the kernel sweeps the frames like a clock hand, clearing use bits and evicting the first page whose bit is 0. Pages used since the last sweep get a second chance. The cost is paid only on page faults, and the result is close to LRU, which is why real systems use clock or variants of it.",
    kriterier: [
      "FIFO: load order; simple, but Belady's anomaly",
      "MIN: furthest next use; optimal but needs the future",
      "LRU: least recently used; good with locality, but too costly to implement exactly",
      "Clock: use bit + sweeping hand approximates LRU cheaply",
      "Why clock: hardware support is just one bit and work only happens on faults",
    ],
    poeng: 8,
    forklaring: "Covers the replacement policies in the caching and virtual memory lecture.",
  },
  // ───────────── scheduling ─────────────
  {
    id: "sc-rr-like",
    kapittel: "scheduling",
    type: "mc",
    sporsmal: "All jobs arrive at time 0 and have the same length. How does round robin with a small quantum compare with FIFO?",
    alternativer: [
      "RR gives a worse average completion time",
      "RR gives a better average completion time",
      "RR and FIFO give the same completion times",
      "RR gives a better average completion time only with many jobs",
    ],
    forklaring:
      "With RR every job gets a slice in turn, so they all finish close to the end. FIFO lets the first job finish early, the next one later, and so on, which gives a lower average (2025 Q12). RR does win on time until first run, which is why the definition of response time matters.",
  },
  {
    id: "sc-kvantum",
    kapittel: "scheduling",
    type: "mc",
    sporsmal: "What happens when the time quantum of a round robin scheduler is made longer?",
    alternativer: [
      "Scheduling overhead decreases",
      "Average response time decreases",
      "Each job's run time gets shorter",
      "Short jobs finish sooner on average",
    ],
    forklaring:
      "Fewer quanta means fewer context switches, so less time is lost to switching (2025 Q18). But jobs wait longer for their turn, so response time increases, and in the limit RR becomes FIFO. A job's own run time does not change.",
  },
  {
    id: "sc-srtf-ulempe",
    kapittel: "scheduling",
    type: "mc",
    sporsmal: "What is the main problem with shortest remaining time first (SRTF)?",
    alternativer: [
      "Long jobs can starve, and job lengths must be known",
      "It gives a worse average turnaround than FIFO",
      "It cannot preempt a running job when a short job arrives",
      "It needs a separate queue for every possible priority",
    ],
    forklaring:
      "SRTF is optimal for average turnaround, but a steady stream of short jobs keeps a long job waiting forever, and the scheduler does not know how long a job will run. Real schedulers estimate it from past behaviour, as MFQ does. SRTF is the preemptive version of SJF.",
  },
  {
    id: "sc-mfq",
    kapittel: "scheduling",
    type: "mc",
    sporsmal: "In a multi-level feedback queue (MFQ), what happens to a job that uses its whole quantum?",
    alternativer: [
      "It moves down to a lower-priority queue with a longer quantum",
      "It moves up to a higher-priority queue with a shorter quantum",
      "It stays in its queue and is placed first in line",
      "It is removed until all the other jobs have finished",
    ],
    forklaring:
      "Using the whole quantum suggests a CPU-bound job, so MFQ lowers its priority and gives it longer slices. Jobs that block for I/O before the quantum ends stay high, so interactive tasks get fast response. A periodic priority boost prevents starvation of the low queues.",
  },
  {
    id: "sc-work-conserving",
    kapittel: "scheduling",
    type: "mc",
    sporsmal: "What does it mean that a scheduling policy is work-conserving?",
    alternativer: [
      "The processor is never idle while a task is ready to run",
      "Every task gets the same share of the processor",
      "A task is never preempted before it has finished",
      "The scheduler itself uses no processor time",
    ],
    forklaring:
      "Work-conserving: if there is work, the CPU does it. FIFO, SJF and RR are all work-conserving. Equal shares is fairness (max-min fairness), and never preempting is the definition of a non-preemptive policy.",
  },
  {
    id: "sc-affinitet",
    kapittel: "scheduling",
    type: "mc",
    sporsmal: "Why does a multiprocessor scheduler try to run a thread on the same core as last time (affinity scheduling)?",
    alternativer: [
      "The core's cache may still hold the thread's data",
      "The thread's registers are stored in that core",
      "Other cores are not allowed to run the thread",
      "It lets the thread run with a longer quantum",
    ],
    forklaring:
      "Moving a thread to another core means its working set must be reloaded into that core's cache. Registers are saved in the TCB in memory, so any core can resume the thread; affinity is only about cache reuse.",
  },
  {
    id: "sc-forste-kjoring",
    kapittel: "scheduling",
    type: "mc",
    sporsmal:
      "Response time is defined here as the time from arrival until the job first runs. Ten equal jobs arrive at time 0. Which policy gives the lowest average response time?",
    alternativer: ["Round robin with a short quantum", "FIFO", "SJF", "Round robin with a very long quantum"],
    forklaring:
      "RR with a short quantum lets each job run soon after time 0. FIFO and SJF are the same here (all jobs are equal) and make the last job wait for nine others. RR with a very long quantum behaves like FIFO. With «time until completion» as the definition, the answer would be FIFO instead.",
  },
  {
    id: "sc-sjf",
    kapittel: "scheduling",
    type: "fasit",
    sporsmal: "Four jobs arrive at time 0 with these run times. They are scheduled with SJF (non-preemptive). Give the order, the average turnaround time and the average waiting time.",
    tabell: [
      ["Job", "Run time"],
      ["A", "8"],
      ["B", "4"],
      ["C", "2"],
      ["D", "6"],
    ],
    felt: [
      { etikett: "Order (letters separated by spaces)", svar: ["C B D A"] },
      { etikett: "Average turnaround", svar: ["10"] },
      { etikett: "Average waiting time", svar: ["5"] },
    ],
    sjekk: { type: "sched", pol: "SJF", jobber: [["A", 0, 8], ["B", 0, 4], ["C", 0, 2], ["D", 0, 6]], ut: ["rekkefolge", "turnaround", "vent"] },
    forklaring:
      "Shortest first: C (0–2), B (2–6), D (6–12), A (12–20). Turnaround = finish − arrival: (2 + 6 + 12 + 20)/4 = 10. Waiting = turnaround − run time: (0 + 2 + 6 + 12)/4 = 5. FIFO in the order A B C D would give (8 + 12 + 14 + 20)/4 = 13.5.",
  },
  {
    id: "sc-rr-like-tall",
    kapittel: "scheduling",
    type: "fasit",
    sporsmal: "Jobs A, B and C arrive at time 0 in that order, and each needs 4 time units. With round robin and quantum 1, when does A finish, and what is the average turnaround time?",
    felt: [
      { etikett: "A finishes at", svar: ["10"] },
      { etikett: "Average turnaround", svar: ["11"] },
    ],
    sjekk: { type: "sched", pol: "RR", q: 1, jobber: [["A", 0, 4], ["B", 0, 4], ["C", 0, 4]], ut: ["ferdig:A", "turnaround"] },
    forklaring:
      "The order is A B C A B C A B C A B C. A runs its fourth unit in slot 10, B in 11 and C in 12: average (10 + 11 + 12)/3 = 11. FIFO would finish them at 4, 8 and 12, average 8. Equal jobs are the case where RR does worst.",
  },
  {
    id: "sc-rr-ankomst",
    kapittel: "scheduling",
    type: "fasit",
    sporsmal:
      "Round robin with quantum 2. When a job is preempted at the same moment as new jobs arrive, the new jobs are placed in the queue before the preempted one. When does each job finish, and what is the average time from arrival to first run?",
    tabell: [
      ["Job", "Arrival", "Run time"],
      ["A", "0", "5"],
      ["B", "1", "3"],
      ["C", "2", "1"],
    ],
    felt: [
      { etikett: "A finishes at", svar: ["9"] },
      { etikett: "B finishes at", svar: ["8"] },
      { etikett: "C finishes at", svar: ["5"] },
      { etikett: "Average time until first run", svar: ["1"] },
    ],
    sjekk: {
      type: "sched",
      pol: "RR",
      q: 2,
      jobber: [["A", 0, 5], ["B", 1, 3], ["C", 2, 1]],
      ut: ["ferdig:A", "ferdig:B", "ferdig:C", "respons"],
    },
    forklaring:
      "0–2 A (3 left). At t = 2, B and C have arrived and go before A: queue B C A. 2–4 B (1 left), 4–5 C (done at 5), 5–7 A (1 left), 7–8 B (done at 8), 8–9 A (done at 9). First run: A at 0 (0), B at 2 (1), C at 4 (2), average 1. Always state your tie rule on the exam.",
  },
  {
    id: "sc-srtf",
    kapittel: "scheduling",
    type: "fasit",
    sporsmal: "The jobs below are scheduled with SRTF (preemptive shortest remaining time first). Give the order of execution, the average waiting time and the average turnaround time.",
    tabell: [
      ["Job", "Arrival", "Run time"],
      ["A", "0", "7"],
      ["B", "2", "4"],
      ["C", "4", "1"],
      ["D", "5", "4"],
    ],
    felt: [
      { etikett: "Order (a letter each time the CPU switches job)", svar: ["A B C B D A"] },
      { etikett: "Average waiting time", svar: ["3"] },
      { etikett: "Average turnaround", svar: ["7"] },
    ],
    sjekk: {
      type: "sched",
      pol: "SRTF",
      jobber: [["A", 0, 7], ["B", 2, 4], ["C", 4, 1], ["D", 5, 4]],
      ut: ["rekkefolge", "vent", "turnaround"],
    },
    forklaring:
      "0–2 A (5 left). t = 2: B (4) < A (5), so B runs 2–4 (2 left). t = 4: C (1) runs 4–5. t = 5: B (2) < D (4) < A (5): B 5–7, D 7–11, A 11–16. Finish: A 16, B 7, C 5, D 11. Turnaround (16 + 5 + 1 + 6)/4 = 7; waiting = turnaround − run time: (9 + 1 + 0 + 2)/4 = 3.",
  },
  {
    id: "sc-prioritet",
    kapittel: "scheduling",
    type: "fasit",
    sporsmal: "Four jobs arrive at time 0 and are scheduled non-preemptively by priority (1 is the highest). Give the order and the average waiting time.",
    tabell: [
      ["Job", "Run time", "Priority"],
      ["A", "3", "3"],
      ["B", "6", "1"],
      ["C", "4", "2"],
      ["D", "2", "4"],
    ],
    felt: [
      { etikett: "Order (letters separated by spaces)", svar: ["B C A D"] },
      { etikett: "Average waiting time", svar: ["7.25"] },
    ],
    sjekk: { type: "sched", pol: "PRIO", jobber: [["A", 0, 3, 3], ["B", 0, 6, 1], ["C", 0, 4, 2], ["D", 0, 2, 4]], ut: ["rekkefolge", "vent"] },
    forklaring:
      "B (0–6), C (6–10), A (10–13), D (13–15). Waiting times: B 0, C 6, A 10, D 13, so (0 + 6 + 10 + 13)/4 = 29/4 = 7.25. Note that the short job D waits longest: priority ignores run time.",
  },
  {
    id: "sc-l-politikk",
    kapittel: "scheduling",
    type: "langsvar",
    sporsmal:
      "Compare FIFO, SJF/SRTF and round robin with respect to average turnaround time, response time, fairness and overhead. Which would you choose for an interactive system, and why?",
    modellsvar:
      "FIFO runs jobs in arrival order until they finish. It has minimal overhead and is good when jobs are similar, but a long job at the front makes all short jobs wait (the convoy effect), so average turnaround can be poor. SJF (and its preemptive form SRTF) always runs the shortest job; it is optimal for average turnaround, but long jobs can starve and it requires knowing job lengths, which a real scheduler does not. Round robin gives every ready job a quantum in turn. It is fair and gives a short time until first run, but every switch costs overhead, and with equal-length jobs it gives a worse average completion time than FIFO, because all jobs finish near the end. The quantum is a trade-off: short gives good response but high overhead; long approaches FIFO. For an interactive system I would choose a round-robin-based policy, ideally MFQ: interactive jobs that block quickly stay at high priority and get fast response, while CPU-bound jobs move down to longer quanta, approximating SJF without knowing job lengths.",
    kriterier: [
      "FIFO: low overhead, but short jobs wait behind long ones",
      "SJF/SRTF: optimal average turnaround, but starvation and needs job lengths",
      "RR: fair and responsive, but switching overhead; worse than FIFO for equal jobs",
      "The quantum trades response time against overhead",
      "A justified choice for interactive use (RR or MFQ)",
    ],
    poeng: 8,
    forklaring: "Follows the comparisons in the scheduling lecture and exercise.",
  },
  // ───────────── multi-object ─────────────
  {
    id: "mo-false-sharing",
    kapittel: "multi-object",
    type: "mc",
    sporsmal: "Two threads on different cores each update their own counter, but the program is much slower than expected. The counters are adjacent in one struct. What is the likely cause?",
    alternativer: [
      "False sharing: both counters are in the same cache line",
      "Lock contention: both threads wait for the same lock",
      "Deadlock: each thread holds what the other one needs",
      "Starvation: one thread never gets scheduled at all",
    ],
    forklaring:
      "Cache coherence works per cache line (often 64 bytes). Each write invalidates the line in the other core's cache, so the line bounces between cores although no data is actually shared (2023 Q15, 2024 Q15). Padding each counter to its own line fixes it. There is no lock here, so contention and deadlock do not apply.",
  },
  {
    id: "mo-betingelser",
    kapittel: "multi-object",
    type: "mc",
    sporsmal: "Which of these is NOT one of the four necessary conditions for deadlock?",
    alternativer: ["Starvation of a thread", "Bounded resources", "No preemption", "Wait while holding"],
    forklaring:
      "The four conditions are bounded resources (limited access), no preemption, wait while holding, and a circular waiting chain. All must hold for deadlock. Starvation is a different problem: a thread waits indefinitely while others make progress.",
  },
  {
    id: "mo-lasrekkefolge",
    kapittel: "multi-object",
    type: "mc",
    sporsmal: "All threads acquire locks in the same global order (for example by address). Which deadlock condition does this remove?",
    alternativer: ["Circular waiting", "Bounded resources", "No preemption", "Wait while holding"],
    forklaring:
      "If every thread takes lock A before lock B, no thread can hold B while waiting for A, so a cycle of waiting threads is impossible. Threads still hold one lock while waiting for the next, and locks still cannot be taken away; only the circular chain is broken.",
  },
  {
    id: "mo-utrygg",
    kapittel: "multi-object",
    type: "mc",
    sporsmal: "In Banker's algorithm, what does it mean that a state is unsafe?",
    alternativer: [
      "Some sequence of future requests can lead to deadlock",
      "The threads are already in a deadlock",
      "Every possible sequence of requests leads to deadlock",
      "Some thread has asked for more than its stated maximum",
    ],
    forklaring:
      "Safe: there is an order in which every thread can get its maximum and finish. Unsafe: no such order is guaranteed, so deadlock may happen depending on what the threads request, but threads may also release resources in time. Deadlocked (doomed) is the stronger state.",
  },
  {
    id: "mo-rcu",
    kapittel: "multi-object",
    type: "mc",
    sporsmal: "When is read-copy-update (RCU) a good fit?",
    alternativer: [
      "Data that is read very often and updated rarely",
      "Data that is updated very often and read rarely",
      "Data that only one thread ever reads or writes",
      "Data that must never have more than one version",
    ],
    forklaring:
      "With RCU readers take no lock, so reads are very cheap. A writer makes a new copy, publishes it with one atomic pointer update, and frees the old copy after all readers that might see it are done (the grace period). Writes are therefore expensive, and for a while two versions exist.",
  },
  {
    id: "mo-mcs",
    kapittel: "multi-object",
    type: "mc",
    sporsmal: "What is the advantage of an MCS lock over a test-and-set spinlock under high contention?",
    alternativer: [
      "Each waiter spins on its own flag, not on one shared cache line",
      "Waiters sleep in the kernel instead of spinning",
      "It needs no atomic instructions to acquire the lock",
      "It lets several threads hold the lock at the same time",
    ],
    forklaring:
      "With test-and-set all waiters hammer the same lock variable, so the cache line bounces between cores. MCS puts waiters in a queue where each spins on a flag in its own node, and the holder hands the lock to the next waiter. It still uses an atomic compare-and-swap to join the queue.",
  },
  {
    id: "mo-finkornet",
    kapittel: "multi-object",
    type: "mc",
    sporsmal: "A hash table protected by one lock becomes a bottleneck. You give each bucket its own lock. What new risk must you handle?",
    alternativer: [
      "Deadlock when an operation needs locks on two buckets",
      "Lost updates within a single bucket",
      "False sharing between threads on different processes",
      "Readers seeing a bucket that is only half updated",
    ],
    forklaring:
      "Fine-grained locking reduces contention, but an operation that touches two buckets (for example moving an item or resizing) must take two locks, and two threads doing it in opposite order can deadlock. Use a fixed lock order. Each bucket is still protected by its own lock, so updates within it are safe.",
  },
  {
    id: "mo-banker",
    kapittel: "multi-object",
    type: "fasit",
    sporsmal:
      "A system has three resource types. Is the state below safe, and which thread is the only one that can run to completion first?",
    tabell: [
      ["Thread", "Allocation", "Max"],
      ["T0", "1 0 1", "3 2 2"],
      ["T1", "2 1 0", "2 2 1"],
      ["T2", "0 1 1", "1 1 3"],
      ["T3", "1 0 0", "3 1 0"],
      ["Available", "1 1 1", ""],
    ],
    felt: [
      { etikett: "Safe? (yes/no)", svar: ["yes"] },
      { etikett: "First thread (T0–T3)", svar: ["T1"] },
    ],
    sjekk: {
      type: "banker",
      tilgjengelig: [1, 1, 1],
      allokert: [[1, 0, 1], [2, 1, 0], [0, 1, 1], [1, 0, 0]],
      maks: [[3, 2, 2], [2, 2, 1], [1, 1, 3], [3, 1, 0]],
      ut: ["trygg", "forst"],
    },
    forklaring:
      "Need = Max − Allocation: T0 2 2 1, T1 0 1 1, T2 1 0 2, T3 2 1 0. Only T1 fits in Available 1 1 1. When T1 finishes it returns 2 1 0, giving 3 2 1. Now T0 (2 2 1) fits → 4 2 2, then T2 → 4 3 3, then T3. Every thread can finish, so the state is safe.",
  },
  {
    id: "mo-banker-foresporsel",
    kapittel: "multi-object",
    type: "fasit",
    sporsmal:
      "Same system as the previous question (Available 1 1 1; T3 has 1 0 0 and max 3 1 0). T3 now requests 1 1 0. Pretend to grant it: is the resulting state safe? Should Banker's algorithm grant the request?",
    tabell: [
      ["Thread", "Allocation", "Max"],
      ["T0", "1 0 1", "3 2 2"],
      ["T1", "2 1 0", "2 2 1"],
      ["T2", "0 1 1", "1 1 3"],
      ["T3", "1 0 0", "3 1 0"],
      ["Available", "1 1 1", ""],
    ],
    felt: [
      { etikett: "Safe after granting? (yes/no)", svar: ["no"] },
      { etikett: "Grant the request? (yes/no)", svar: ["no"] },
    ],
    sjekk: {
      type: "banker",
      tilgjengelig: [0, 0, 1],
      allokert: [[1, 0, 1], [2, 1, 0], [0, 1, 1], [2, 1, 0]],
      maks: [[3, 2, 2], [2, 2, 1], [1, 1, 3], [3, 1, 0]],
      ut: ["trygg", "trygg"],
    },
    forklaring:
      "After granting: Available 0 0 1, T3 allocation 2 1 0 (need 1 0 0). Needs: T0 2 2 1, T1 0 1 1, T2 1 0 2, T3 1 0 0. No need fits in 0 0 1, so no thread is guaranteed to finish: unsafe. Banker's algorithm makes T3 wait, although the request itself fits in Available.",
    poeng: 4,
  },
  {
    id: "mo-filosofer",
    kapittel: "multi-object",
    type: "fasit",
    sporsmal: "Five philosophers sit at a round table with one chopstick between each pair. A philosopher needs both neighbouring chopsticks to eat. At most how many can eat at the same time?",
    felt: [{ etikett: "Maximum eating at once", svar: ["2"] }],
    sjekk: { type: "regn", verdier: ["Math.floor(5 / 2)"] },
    forklaring:
      "Each eater uses 2 of the 5 chopsticks, so at most ⌊5/2⌋ = 2 can eat, for example philosophers 1 and 3. If all five pick up their left chopstick first, each waits for the right one: a circular wait and a deadlock.",
  },
  {
    id: "mo-l-deadlock",
    kapittel: "multi-object",
    type: "langsvar",
    sporsmal:
      "Two threads transfer money between bank accounts. transfer(a, b) locks account a, then account b, moves the money and unlocks both. Explain how this can deadlock, which of the four conditions are met, and give a fix.",
    modellsvar:
      "If thread 1 calls transfer(x, y) and thread 2 calls transfer(y, x) at the same time, thread 1 can lock x and thread 2 lock y. Then thread 1 waits for y and thread 2 waits for x, forever. All four necessary conditions hold: bounded resources (each account lock can be held by one thread), no preemption (a lock cannot be taken from its holder), wait while holding (each thread holds one lock while waiting for the other), and a circular wait (1 waits for 2, 2 waits for 1). Fix: break the circular wait with a global lock order, for example always lock the account with the lower account number (or address) first, regardless of the direction of the transfer. Then both threads try the same lock first, and only one gets it. Alternatives: one global lock (simple, less parallelism), or try-lock and back off (release and retry).",
    kriterier: [
      "Concrete interleaving: opposite transfers lock one account each, then wait",
      "Bounded resources and no preemption explained for this case",
      "Wait while holding and circular wait explained for this case",
      "Fix: fixed lock order (for example by account number)",
      "Explains which condition the fix breaks (circular wait)",
    ],
    poeng: 10,
    forklaring: "Classic deadlock example from the multi-object synchronisation lecture.",
  },
  // ───────────── intro ─────────────
  {
    id: "in-roller",
    kapittel: "intro",
    type: "mc",
    sporsmal: "The OS decides which application gets the processor next and stops one program from writing into another's memory. Which role is that?",
    alternativer: ["Referee", "Illusionist", "Glue", "Portability layer"],
    forklaring:
      "The referee manages shared resources and protects applications from each other. The illusionist makes resources look infinite or dedicated (virtual memory, a virtual processor per thread). Glue is the common services: files, windows, libraries.",
  },
  {
    id: "in-illusjon",
    kapittel: "intro",
    type: "mc",
    sporsmal: "Each program behaves as if it has the whole memory and processor to itself. What is this called?",
    alternativer: ["Virtualisation", "Isolation", "Portability", "Time-sharing"],
    forklaring:
      "Virtualisation gives the illusion of resources that are not physically there, or not there exclusively (2024 Q2). Isolation is about one program not affecting another. Time-sharing is one mechanism behind the illusion, not the illusion itself.",
  },
  {
    id: "in-tilgjengelighet",
    kapittel: "intro",
    type: "mc",
    sporsmal: "How can the availability of a system be increased?",
    alternativer: ["Increase MTTF or decrease MTTR", "Decrease MTTF or increase MTTR", "Increase both MTTF and MTTR", "Decrease both MTTF and MTTR"],
    forklaring:
      "Availability = MTTF / (MTTF + MTTR): the share of time the system works. Failing less often (higher mean time to failure) or recovering faster (lower mean time to repair) both help (2023 Q2).",
  },
  {
    id: "in-palitelighet",
    kapittel: "intro",
    type: "mc",
    sporsmal: "Which situation shows poor reliability of the operating system itself?",
    alternativer: [
      "A memory leak in one program makes other programs stop responding",
      "A program crashes because it dereferences a null pointer",
      "A program runs slowly because it uses an inefficient algorithm",
      "A program refuses to open a file it has no permission to read",
    ],
    forklaring:
      "The OS should isolate programs, so one program's fault must not take others down (2024 Q1). A crash in the faulty program alone is that program's bug, and the OS did its job by stopping it. A permission refusal is the OS working as intended.",
  },
  {
    id: "in-latens",
    kapittel: "intro",
    type: "mc",
    sporsmal: "A web server handles more requests per second after a change, but each request takes longer. What happened?",
    alternativer: [
      "Throughput went up while latency went up as well",
      "Latency went down while throughput went down as well",
      "Both throughput and latency improved",
      "Overhead went down, so latency must have fallen",
    ],
    forklaring:
      "Throughput is work per unit time; latency (response time) is how long one task takes. Batching requests, for example, often raises throughput at the cost of latency. They are different metrics and can move in opposite directions.",
  },
  {
    id: "in-tilgjengelighet-tall",
    kapittel: "intro",
    type: "fasit",
    sporsmal:
      "A server fails on average every 999 hours (MTTF) and takes 1 hour to repair (MTTR). What is its availability in percent? What does it become if the repair time is halved?",
    felt: [
      { etikett: "Availability (%)", svar: ["99.9"] },
      { etikett: "With MTTR = 0.5 h (%)", svar: ["99.95"] },
    ],
    sjekk: { type: "regn", verdier: ["999 / (999 + 1) * 100", "999 / (999 + 0.5) * 100"] },
    forklaring: "Availability = MTTF / (MTTF + MTTR) = 999/1000 = 99.9 %. Halving MTTR gives 999/999.5 ≈ 99.95 %: down time per year falls from about 8.8 to 4.4 hours.",
  },
  {
    id: "in-l-roller",
    kapittel: "intro",
    type: "langsvar",
    sporsmal: "Describe the three roles of an operating system (referee, illusionist, glue) with one concrete example of each from Linux.",
    modellsvar:
      "Referee: the OS manages resources shared between applications and protects them from each other. Example: the scheduler decides which process runs on each core, and each process has its own address space so it cannot overwrite another's memory; a timer interrupt takes the CPU back from a program in an endless loop. Illusionist: the OS hides the limits of the hardware and gives each application the illusion of plentiful, dedicated resources. Example: virtual memory gives each process a large private address space, even if physical memory is smaller and shared; threads behave as if each had its own processor. Glue: the OS provides common services that make applications easier to write and able to work together. Example: the file system and the read/write interface let any program save data and share it with another program; pipes connect programs in a shell.",
    kriterier: [
      "Referee: resource sharing and protection, with a fitting example",
      "Illusionist: virtualisation of hardware, with a fitting example",
      "Glue: common services and abstractions, with a fitting example",
      "The examples come from a real system and are explained, not just named",
    ],
    poeng: 6,
    forklaring: "The three roles are the framework of OSPP chapter 1 and the first lecture.",
  },
  // ───────────── kernel ─────────────
  {
    id: "ke-trap",
    kapittel: "kernel",
    type: "mc",
    sporsmal: "What is a trap (system call or exception)?",
    alternativer: [
      "A synchronous transfer from user mode to kernel mode",
      "An asynchronous signal from a device to the processor",
      "A transfer from kernel mode back to user mode",
      "A signal that the kernel sends to a user process",
    ],
    forklaring:
      "A trap is caused by the instruction the program is executing (a syscall instruction, a divide by zero), so it is synchronous (2025 Q10). An interrupt comes from a device at any time and is asynchronous. A signal to a process is an upcall.",
  },
  {
    id: "ke-modusbytte",
    kapittel: "kernel",
    type: "mc",
    sporsmal: "Which of these operations in a C program causes a switch to kernel mode?",
    alternativer: ['printf("%d\\n", x);', "x = x * 2 + 1;", "int *p = &x;", "y = sizeof(x);"],
    mono: true,
    forklaring:
      "printf formats the text in user space, but to print it the C library calls write, a system call (2023 Q8). Arithmetic, taking an address and sizeof are ordinary instructions (sizeof is even computed by the compiler).",
  },
  {
    id: "ke-retur",
    kapittel: "kernel",
    type: "mc",
    sporsmal: "What does the atomic return-from-interrupt instruction (iret on x86) do?",
    alternativer: [
      "Restores PC, stack pointer and status word, and switches to user mode",
      "Saves PC, stack pointer and status word, and switches to kernel mode",
      "Sends an acknowledgement to the device that raised the interrupt",
      "Restores the registers, but keeps the processor in kernel mode",
    ],
    forklaring:
      "It must be atomic: if the PC were restored before the mode switch, the kernel would run user code with kernel privileges, or the other way round. Saving state and switching to kernel mode is what the hardware does on entry to the handler (2023 Q4).",
  },
  {
    id: "ke-kernelstakk",
    kapittel: "kernel",
    type: "mc",
    sporsmal: "Why does the kernel handle interrupts and system calls on its own stack and not on the user's?",
    alternativer: [
      "The user stack cannot be trusted: it may be invalid or modified",
      "The user stack is too small to hold any saved registers",
      "The hardware cannot write to memory in the user's address space",
      "The user stack is cleared by the processor on each trap",
    ],
    forklaring:
      "The user program controls its stack pointer, so it may point to unmapped memory or to data another thread changes while the kernel is running (2025 Q17). The kernel therefore switches to a kernel stack it controls before saving anything.",
  },
  {
    id: "ke-polling",
    kapittel: "kernel",
    type: "mc",
    sporsmal: "What is the drawback of polling a device compared with using interrupts?",
    alternativer: [
      "The processor wastes cycles checking a device that is not ready",
      "Each poll requires the device to raise an interrupt",
      "Polling cannot be used for devices that use DMA",
      "Polling can only be done from user mode, which is slow",
    ],
    forklaring:
      "With polling the CPU repeatedly checks a status register, mostly finding nothing (2024 Q9). Interrupts let the CPU do other work until the device signals. For very fast devices under heavy load, polling can still win, because each interrupt has a fixed cost.",
  },
  {
    id: "ke-mikrokjerne",
    kapittel: "kernel",
    type: "mc",
    sporsmal: "What characterises a microkernel?",
    alternativer: [
      "Most OS services, like file systems and drivers, run as user-level processes",
      "The whole OS, including drivers and file systems, runs in kernel mode",
      "The kernel is written for one specific hardware platform only",
      "Applications run directly on the hardware without a kernel",
    ],
    forklaring:
      "A microkernel keeps only the bare minimum (address spaces, threads, message passing) in kernel mode. Services run in separate user processes, so a faulty driver cannot crash the kernel, at the cost of more context switches (2024 Q10). Linux is a monolithic kernel with loadable modules.",
  },
  {
    id: "ke-timer",
    kapittel: "kernel",
    type: "mc",
    sporsmal: "A user program runs an endless loop with no system calls. How does the kernel get control back?",
    alternativer: ["A timer interrupt", "A page fault", "A system call from the scheduler", "An upcall to the program"],
    forklaring:
      "The kernel programs a hardware timer before it lets user code run. When the timer fires, the interrupt switches to kernel mode, and the scheduler can pick another process (2023 Q7). Without it, a loop could keep the CPU forever.",
  },
  {
    id: "ke-upcall",
    kapittel: "kernel",
    type: "mc",
    sporsmal: "What is an upcall, as a UNIX signal is?",
    alternativer: [
      "The kernel notifies a user process of an event",
      "A user process asks the kernel to do an operation",
      "A device interrupts the processor to report completion",
      "A thread hands the processor over to another thread",
    ],
    forklaring:
      "An upcall is the reverse of a system call: the kernel interrupts the normal flow of a user process and runs a handler in it (2024 Q8). Asking the kernel is a system call; a device notifying the processor is an interrupt; handing over the CPU is yield.",
  },
  {
    id: "ke-privilegert",
    kapittel: "kernel",
    type: "mc",
    sporsmal: "Which instruction must be privileged (kernel mode only)?",
    alternativer: ["Disabling interrupts", "Adding two registers", "Calling a function", "Executing a system call instruction"],
    forklaring:
      "A user program that could disable interrupts could stop the timer and keep the CPU forever. Changing the page-table base register and doing I/O are privileged for the same reason. The syscall instruction is deliberately allowed in user mode: it is the controlled way into the kernel.",
  },
  {
    id: "ke-signal",
    kapittel: "kernel",
    type: "fasit",
    sporsmal: "What does this program print?",
    kode: `#include <signal.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>

static volatile sig_atomic_t got = 0;

static void handler(int sig) {
    (void)sig;
    got++;
}

int main(void) {
    struct sigaction sa;
    memset(&sa, 0, sizeof sa);
    sa.sa_handler = handler;
    sigaction(SIGTERM, &sa, NULL);

    printf("before\\n");
    kill(getpid(), SIGTERM);
    kill(getpid(), SIGTERM);
    printf("after: got = %d\\n", (int)got);
    return 0;
}`,
    felt: [{ etikett: "Output", svar: ["before\nafter: got = 2"], linjer: 2 }],
    sjekk: { type: "c" },
    forklaring:
      "With a handler installed, SIGTERM no longer kills the process. A signal a process sends to itself is delivered before kill returns, so the handler runs twice and got is 2. Without sigaction the process would die at the first kill and print only «before». SIGKILL cannot be caught.",
  },
  {
    id: "ke-l-syscall",
    kapittel: "kernel",
    type: "langsvar",
    sporsmal: "Describe step by step what happens when a user program calls read(fd, buf, n), from the library call until read returns in the program.",
    modellsvar:
      "1) The C library wrapper puts the system call number for read and the arguments in registers and executes the trap (syscall) instruction. 2) The hardware switches to kernel mode, switches to the kernel stack, saves the user PC, stack pointer and flags, and jumps to the system call handler through the interrupt vector. 3) The handler saves the remaining registers and looks up the system call number in the system call table. 4) The kernel stub validates the arguments: fd must be an open file of this process (else EBADF), buf must be a valid, writable user address range (else EFAULT). It does not trust anything from user space. 5) The kernel performs the read: if the data is in the file cache it is copied, otherwise the process blocks while the disk reads, and another process runs meanwhile. 6) The data is copied into buf in user space, and the return value (bytes read, or −1 with errno) is placed in a register. 7) Registers are restored, and the atomic return-from-interrupt switches back to user mode at the instruction after the trap. The library wrapper returns the value to the program.",
    kriterier: [
      "Library wrapper puts syscall number and arguments in registers and traps",
      "Hardware switches mode and stack, saves PC/SP/flags, jumps via the vector table",
      "Kernel validates the arguments (fd, pointer, length) without trusting user space",
      "The operation may block; data is copied to the user buffer",
      "Return value in a register; atomic return to user mode",
    ],
    poeng: 10,
    forklaring: "Follows the system call steps in the kernel abstraction lecture.",
  },
  // ───────────── storage ─────────────
  {
    id: "st-seek",
    kapittel: "storage",
    type: "mc",
    sporsmal: "What is rotational delay on a hard disk?",
    alternativer: [
      "Waiting for the sector to spin under the head",
      "Moving the arm to the right track",
      "Reading the bits once the sector is under the head",
      "Waiting for the disk to spin up from standby",
    ],
    forklaring:
      "Access time = seek (moving the arm) + rotational delay (waiting for the sector) + transfer. On average the disk must turn half a revolution, so at 7200 RPM rotational delay is about 4.2 ms.",
  },
  {
    id: "st-sstf",
    kapittel: "storage",
    type: "mc",
    sporsmal: "What is the risk with SSTF (shortest seek time first) disk scheduling?",
    alternativer: [
      "Requests far from the head can starve",
      "It always gives longer total seek time than FIFO",
      "It cannot be used when requests arrive over time",
      "It needs to know the future order of requests",
    ],
    forklaring:
      "SSTF always serves the closest request. If new requests keep arriving near the head, a request at the far edge may never be served. Elevator (SCAN) fixes this by sweeping back and forth. SSTF usually beats FIFO on total seek time.",
  },
  {
    id: "st-hardlenke",
    kapittel: "storage",
    type: "mc",
    sporsmal: "What is the difference between a hard link and a soft (symbolic) link?",
    alternativer: [
      "A hard link is another name for the same inode; a soft link stores a path",
      "A soft link is another name for the same inode; a hard link stores a path",
      "A hard link copies the file's data; a soft link shares it",
      "A hard link only works for directories; a soft link only for files",
    ],
    forklaring:
      "A hard link is a directory entry pointing to the same inode, so both names are equal and the data lives until the last link is removed. A soft link is a small file containing a path; if the target is deleted, the link dangles. Neither copies the data.",
  },
  {
    id: "st-fsync",
    kapittel: "storage",
    type: "mc",
    sporsmal: "write() has returned successfully. Is the data now safely on disk?",
    alternativer: [
      "Not necessarily; fsync() forces it to stable storage",
      "Yes, write only returns when the disk has the data",
      "Yes, as long as close() has not been called yet",
      "No, the data is lost unless the file is opened with O_TRUNC",
    ],
    forklaring:
      "write normally copies the data into the kernel's page cache and returns; the kernel writes it to disk later. A crash before that loses the data. fsync blocks until the file's data and metadata are on stable storage. Databases and editors call it for that reason.",
  },
  {
    id: "st-unlink-apen",
    kapittel: "storage",
    type: "mc",
    sporsmal: "A process has a file open, and another process unlinks the file's only name. What happens?",
    alternativer: [
      "The name disappears, but the data remains until the file is closed",
      "The data is deleted at once, and the next read returns an error",
      "unlink fails with an error because the file is in use",
      "The file stays in the directory until it is closed",
    ],
    forklaring:
      "unlink removes a directory entry and decrements the link count. The inode and data are freed only when the link count is 0 and no process has the file open. Programs use this for temporary files: open, unlink, keep using the descriptor.",
  },
  {
    id: "st-disktid",
    kapittel: "storage",
    type: "fasit",
    sporsmal:
      "A disk spins at 7200 RPM, has an average seek time of 5 ms and transfers 100 MB/s (10⁸ bytes per second). What is the average time in ms to read one random 4096-byte block? Use half a revolution as rotational delay. Answer with two decimals.",
    felt: [{ etikett: "Time (ms)", svar: ["9.21", "9.2"] }],
    sjekk: { type: "regn", verdier: ["5 + 60000 / 7200 / 2 + 4096 / 1e8 * 1000"] },
    forklaring:
      "One revolution takes 60 000 ms / 7200 = 8.33 ms, half of it 4.17 ms. Transfer: 4096 / 10⁸ s = 0.04 ms. Total 5 + 4.17 + 0.04 ≈ 9.21 ms. Seek and rotation dominate completely, which is why sequential access is so much faster than random.",
  },
  {
    id: "st-lenker",
    kapittel: "storage",
    type: "fasit",
    sporsmal: "What does this program print? (It runs on Linux with a writable /tmp.)",
    kode: `#define _POSIX_C_SOURCE 200809L
#include <fcntl.h>
#include <stdio.h>
#include <sys/stat.h>
#include <unistd.h>

static long links(const char *path) {
    struct stat st;
    if (stat(path, &st) == -1)
        return -1;
    return (long)st.st_nlink;
}

int main(void) {
    int fd = open("/tmp/a.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);
    write(fd, "data", 4);
    close(fd);

    link("/tmp/a.txt", "/tmp/b.txt");
    symlink("/tmp/a.txt", "/tmp/c.txt");
    printf("%ld\\n", links("/tmp/a.txt"));

    unlink("/tmp/a.txt");
    printf("%ld %ld\\n", links("/tmp/b.txt"), links("/tmp/c.txt"));
    return 0;
}`,
    felt: [{ etikett: "Output", svar: ["2\n1 -1"], linjer: 2 }],
    sjekk: { type: "c" },
    forklaring:
      "a.txt and b.txt are two hard links to the same inode, so st_nlink is 2 (the symlink c.txt has its own inode and does not count). After unlink, b.txt still has the data, with link count 1. stat follows the symlink c.txt to /tmp/a.txt, which no longer exists, so it fails: −1. (The #define makes symlink visible under strict -std=c17.)",
  },
  {
    id: "st-trunc",
    kapittel: "storage",
    type: "fasit",
    sporsmal: "What does this program print?",
    kode: `#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

int main(void) {
    char buf[32];
    int fd = open("/tmp/f.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);
    write(fd, "hello world\\n", 12);
    close(fd);

    fd = open("/tmp/f.txt", O_WRONLY);
    write(fd, "HEY", 3);
    close(fd);

    fd = open("/tmp/f.txt", O_RDONLY);
    ssize_t n = read(fd, buf, sizeof buf);
    close(fd);
    printf("%zd: %.*s", n, (int)n, buf);
    return 0;
}`,
    felt: [{ etikett: "Output", svar: ["12: HEYlo world"] }],
    sjekk: { type: "c" },
    forklaring:
      "The second open has no O_TRUNC, so the file keeps its 12 bytes and writing starts at offset 0: HEY overwrites «hel». read gets all 12 bytes, and the file's own newline ends the line. With O_TRUNC the file would be just «HEY» (3 bytes). buf is not null-terminated, which is why %.*s with the length n is used.",
  },
  {
    id: "st-l-kopi",
    kapittel: "storage",
    type: "langsvar",
    sporsmal:
      "Write the core of a program that copies one file to another using open, read, write and close (not stdio). Handle the case where write writes fewer bytes than asked, and explain which flags you use for the destination file.",
    modellkode: `#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

int main(int argc, char *argv[]) {
    if (argc != 3) {
        fprintf(stderr, "usage: %s src dst\\n", argv[0]);
        return 1;
    }
    int in = open(argv[1], O_RDONLY);
    if (in == -1) { perror(argv[1]); return 1; }
    int out = open(argv[2], O_WRONLY | O_CREAT | O_TRUNC, 0644);
    if (out == -1) { perror(argv[2]); close(in); return 1; }

    char buf[4096];
    ssize_t n;
    while ((n = read(in, buf, sizeof buf)) > 0) {
        ssize_t done = 0;
        while (done < n) {
            ssize_t w = write(out, buf + done, n - done);
            if (w == -1) { perror("write"); return 1; }
            done += w;
        }
    }
    if (n == -1) perror("read");
    close(in);
    close(out);
    return n == -1;
}`,
    modellsvar:
      "The destination is opened with O_WRONLY | O_CREAT | O_TRUNC and mode 0644: create it if it does not exist, and empty it if it does, otherwise the old tail would remain when the new file is shorter. read is called in a loop until it returns 0 (end of file) or −1 (error). write may write fewer bytes than asked, so an inner loop writes the rest, starting at buf + done. Every call is checked, and perror reports errors. The descriptors are closed at the end.",
    kriterier: [
      "open for reading, and for writing with O_CREAT | O_TRUNC and a mode",
      "read in a loop until 0 (EOF); −1 handled as an error",
      "Inner loop for partial writes (buf + done, n − done)",
      "Return values checked, errors reported (perror)",
      "Both descriptors closed",
    ],
    poeng: 10,
    forklaring: "Same kind of task as the file I/O exercise. Compiled with -Wall -Wextra -Werror -std=c17.",
  },
  // ───────────── file-systems ─────────────
  {
    id: "fs-navn",
    kapittel: "file-systems",
    type: "mc",
    sporsmal: "In a UNIX file system (FFS), where is a file's name stored?",
    alternativer: ["In the directory that contains it", "In the file's inode", "In the file's first data block", "In the superblock"],
    forklaring:
      "A directory is a file that maps names to inode numbers. The inode holds metadata (size, owner, permissions, block pointers) but not the name, which is why one inode can have several names (hard links). In NTFS, by contrast, the name is an attribute in the file's MFT record.",
  },
  {
    id: "fs-mft",
    kapittel: "file-systems",
    type: "mc",
    sporsmal: "Where does NTFS store the data of a very small file?",
    alternativer: ["Inside the file's own MFT record", "In a separate cluster outside the MFT", "In the parent directory's entry", "In the journal (log file)"],
    forklaring:
      "Each MFT record is about 1 KB. A small file's data fits as a resident attribute in the record itself, so reading it needs no extra disk access (2025 Q4). Larger files store a list of extents in the record instead.",
  },
  {
    id: "fs-fat-tilfeldig",
    kapittel: "file-systems",
    type: "mc",
    sporsmal: "Why is random access to the middle of a large file slow on FAT?",
    alternativer: [
      "The chain of FAT entries must be followed from the start",
      "Each cluster stores a pointer to the next cluster",
      "FAT does not cache the table in memory",
      "Directories must be scanned for each block",
    ],
    forklaring:
      "The directory entry gives the first cluster, and FAT[c] gives the next one. To find block n you follow n links. FFS instead reaches any block through a few pointer lookups in the inode and its indirect blocks. The pointers are in the table, not in the clusters.",
  },
  {
    id: "fs-tilgang",
    kapittel: "file-systems",
    type: "mc",
    sporsmal: "In UNIX, at what level are the read/write/execute permissions set?",
    alternativer: ["Per file", "Per directory only", "Per disk partition", "Per process"],
    forklaring:
      "Each inode has an owner, a group and rwx bits for owner, group and others (2025 Q2). Directories have their own permissions too, which control listing and creating entries, but every file has its own bits. A process has a user ID, which is checked against them.",
  },
  {
    id: "fs-journal",
    kapittel: "file-systems",
    type: "mc",
    sporsmal: "What problem does journalling solve?",
    alternativer: [
      "A crash during a multi-block update leaves the file system inconsistent",
      "Random access to large files requires following long chains",
      "Small files waste most of a data block",
      "Files belonging to one directory end up far apart on disk",
    ],
    forklaring:
      "Creating a file updates the inode bitmap, the inode and the directory, and a crash in between leaves them out of step. A journal first writes all the updates to a log, then a commit record, and only then the real locations. After a crash, committed transactions are replayed and uncommitted ones ignored.",
  },
  {
    id: "fs-blokkgruppe",
    kapittel: "file-systems",
    type: "mc",
    sporsmal: "Why does FFS divide the disk into block groups and place a file's inode and data in the same group as its directory?",
    alternativer: [
      "To reduce seek time for files that are used together",
      "To let each group be formatted with its own block size",
      "To limit how many files each user can create",
      "To store the file name next to the file's data",
    ],
    forklaring:
      "Files in the same directory are often used together. Keeping their inodes and data close cuts seek time. New directories are spread to other groups so that no group fills up. The file name is still stored in the directory.",
  },
  {
    id: "fs-ffs-storrelse",
    kapittel: "file-systems",
    type: "fasit",
    sporsmal:
      "An FFS-like inode has 10 direct pointers, 1 single indirect and 1 double indirect pointer. Blocks are 1 KiB and pointers 4 bytes. How many KiB of the file can be reached through the direct pointers, the single indirect pointer and the double indirect pointer?",
    felt: [
      { etikett: "Direct (KiB)", svar: ["10"] },
      { etikett: "Single indirect (KiB)", svar: ["256"] },
      { etikett: "Double indirect (KiB)", svar: ["65536"] },
    ],
    sjekk: { type: "regn", verdier: ["10 * 1", "1024 / 4 * 1", "(1024 / 4) ** 2 * 1"] },
    forklaring:
      "One block holds 1024 / 4 = 256 pointers. Direct: 10 × 1 KiB. Single indirect: 256 blocks = 256 KiB. Double indirect: 256 × 256 = 65 536 blocks = 64 MiB. The largest file is the sum, about 64.3 MiB. With 4 KiB blocks and 12 direct pointers the same calculation gives 48 KiB, 4 MiB and 4 GiB.",
  },
  {
    id: "fs-fat-volum",
    kapittel: "file-systems",
    type: "fasit",
    sporsmal: "FAT32 uses 28 bits of each FAT entry as the cluster number. With 32 KiB clusters, what is the largest volume in TiB?",
    felt: [{ etikett: "Max volume (TiB)", svar: ["8"] }],
    sjekk: { type: "regn", verdier: ["2 ** 28 * 32 * 1024 / 2 ** 40"] },
    forklaring:
      "2²⁸ clusters × 2¹⁵ bytes = 2⁴³ bytes = 8 TiB. Same method as 2023 Q18, which used a different cluster size. Do the calculation in powers of two and convert at the end: 2⁴⁰ bytes = 1 TiB.",
  },
  {
    id: "fs-fat-kjede",
    kapittel: "file-systems",
    type: "fasit",
    sporsmal:
      "A file's directory entry says the first cluster is 9. The FAT contains: FAT[4] = 12, FAT[7] = EOF, FAT[9] = 4, FAT[12] = 7. Which cluster holds block 2 of the file (counting from 0), and how many clusters does the file use?",
    felt: [
      { etikett: "Cluster for block 2", svar: ["12"] },
      { etikett: "Number of clusters", svar: ["4"] },
    ],
    sjekk: {
      type: "regn",
      verdier: [
        "(() => { const f = { 4: 12, 7: -1, 9: 4, 12: 7 }; let c = 9; for (let i = 0; i < 2; i++) c = f[c]; return c; })()",
        "(() => { const f = { 4: 12, 7: -1, 9: 4, 12: 7 }; let n = 0; for (let c = 9; c !== -1; c = f[c]) n++; return n; })()",
      ],
    },
    forklaring: "The chain is 9 → 4 → 12 → 7 → EOF. Block 0 is in cluster 9, block 1 in 4, block 2 in 12 and block 3 in 7: four clusters. Finding block 2 meant following two links.",
  },
  {
    id: "fs-l-sammenlign",
    kapittel: "file-systems",
    type: "langsvar",
    sporsmal: "Compare how FAT, FFS and NTFS keep track of which blocks belong to a file. Discuss random access, small files and large files.",
    modellsvar:
      "FAT: the directory entry gives the first cluster, and the file allocation table is a linked list: FAT[c] gives the next cluster of the file. It is simple and works well on small media (cameras, USB sticks), but random access to block n needs n steps along the chain, there are no permissions, and files are easily fragmented. FFS: each file has an inode with direct pointers to the first blocks, and single, double and triple indirect pointers for larger files. Small files are reached directly through the inode, and any block in a large file is reached with a few pointer reads, so random access is fast. Every file needs a whole inode and at least one data block. Block groups keep a directory's files close together. NTFS: each file has a record in the Master File Table. Data is described by extents (start cluster + length), so a large contiguous file needs just a few entries. Very small files are stored directly in the MFT record (resident data), which needs no extra access. Large, fragmented files may need extra records for the extent list.",
    kriterier: [
      "FAT: linked list in the table; random access follows the chain",
      "FFS: inode with direct and indirect pointers; fast random access",
      "NTFS: MFT record with extents; small files resident in the record",
      "Discusses small vs large files for at least two of them",
    ],
    poeng: 8,
    forklaring: "Covers the three file systems in the file systems lecture.",
  },
  // ───────────── security ─────────────
  {
    id: "se-gets",
    kapittel: "security",
    type: "mc",
    sporsmal: "Which standard C function cannot be used safely and was removed from C11?",
    alternativer: ["gets", "fgets", "strncpy", "snprintf"],
    forklaring:
      "gets reads a line into a buffer without knowing its size, so longer input overflows the buffer (2025 Q19). fgets(buf, sizeof buf, stdin) takes the size. strncpy and snprintf also take a size, although strncpy may leave the string unterminated.",
  },
  {
    id: "se-minst-privilegium",
    kapittel: "security",
    type: "mc",
    sporsmal: "Which practice goes against the principle of least privilege?",
    alternativer: [
      "Running network daemons as root",
      "Running a web server as its own user",
      "Giving a backup program read access only",
      "Dropping privileges after binding to a port",
    ],
    forklaring:
      "Least privilege: each component gets only the rights it needs (2025 Q11). A daemon running as root gives an attacker who finds a bug full control of the machine. The other three are ways to follow the principle.",
  },
  {
    id: "se-salt",
    kapittel: "security",
    type: "mc",
    sporsmal: "What does a random salt stored with each password hash protect against?",
    alternativer: [
      "Precomputed tables of hashes (rainbow tables)",
      "Guessing a weak password for one targeted user",
      "Reading the password while it is being typed",
      "An attacker who changes the password file",
    ],
    forklaring:
      "With a salt, the same password gives a different hash for each user, so a table of precomputed hashes is useless and equal passwords cannot be spotted (2024 Q20). A targeted guess of a weak password still works: the attacker just includes that user's salt. Salt does nothing against keyloggers or tampering.",
  },
  {
    id: "se-offentlig",
    kapittel: "security",
    type: "mc",
    sporsmal: "Alice wants to send Bob a message only Bob can read, and Bob must be able to verify it came from Alice. What is needed with public-key cryptography?",
    alternativer: [
      "Both must know each other's public keys",
      "Both must share one secret symmetric key",
      "Only Bob's public key needs to be known",
      "Only Alice's public key needs to be known",
    ],
    forklaring:
      "Alice signs with her private key (Bob verifies with Alice's public key) and encrypts with Bob's public key (only Bob's private key can decrypt). Both directions need the other party's public key (2023 Q22). A shared symmetric key would need to be exchanged securely first.",
  },
  {
    id: "se-aslr",
    kapittel: "security",
    type: "mc",
    sporsmal: "What does address space layout randomisation (ASLR) do?",
    alternativer: [
      "Places the stack, heap and code at random addresses",
      "Encrypts the stack so that it cannot be read",
      "Places a random value before the return address",
      "Makes the stack non-executable for user programs",
    ],
    forklaring:
      "With ASLR the attacker does not know where the stack, heap, code or libraries are, which makes it hard to jump to injected code or to libc functions (2024 Q7). A random value before the return address is a stack canary; a non-executable stack is NX/DEP. They are separate defences.",
  },
  {
    id: "se-kanari",
    kapittel: "security",
    type: "mc",
    sporsmal: "A stack canary is enabled. Which buffer overflow does it NOT stop?",
    alternativer: [
      "One that only overwrites a local variable below the canary",
      "One that overwrites the return address of the function",
      "One that overwrites the saved frame pointer",
      "One that writes far past the end of the stack frame",
    ],
    forklaring:
      "The canary sits between the local variables and the saved frame pointer and return address. The function checks it before returning, so any overflow that reaches the return address also changes the canary. An overflow that only changes another local variable, like b in the security exercise, never touches the canary.",
  },
  {
    id: "se-setuid",
    kapittel: "security",
    type: "mc",
    sporsmal: "What happens when a user runs a program whose setuid bit is set and which is owned by root?",
    alternativer: [
      "The process runs with root's privileges",
      "The process runs with the user's privileges",
      "The program can only be run by root",
      "The program's file can be changed by any user",
    ],
    forklaring:
      "setuid makes the effective user ID the file's owner, so passwd can update the password file on behalf of an ordinary user. That is why setuid programs must be very careful: any bug in them is a bug running as root.",
  },
  {
    id: "se-autentisering",
    kapittel: "security",
    type: "mc",
    sporsmal: "What is the difference between authentication and authorisation?",
    alternativer: [
      "Authentication checks who you are; authorisation checks what you may do",
      "Authorisation checks who you are; authentication checks what you may do",
      "Authentication encrypts the data; authorisation signs it",
      "They are two names for the same check of a password",
    ],
    forklaring:
      "Logging in with a password authenticates the user. Every later access (opening a file) is authorised by checking the permissions against that identity, for example in the access control matrix.",
  },
  {
    id: "se-passord-tall",
    kapittel: "security",
    type: "fasit",
    sporsmal:
      "An attacker can test 10⁹ password hashes per second. How many seconds does it take to try every password of exactly 8 lowercase letters (a–z)? How many years for every 10-character password of letters (both cases) and digits? Use 365 days per year and give two decimals.",
    felt: [
      { etikett: "8 lowercase (seconds)", svar: ["208.83"] },
      { etikett: "10 letters/digits (years)", svar: ["26.61"] },
    ],
    sjekk: { type: "regn", verdier: ["26 ** 8 / 1e9", "62 ** 10 / 1e9 / (365 * 24 * 3600)"] },
    forklaring:
      "26⁸ ≈ 2.09 × 10¹¹ passwords take about 209 seconds. 62¹⁰ ≈ 8.39 × 10¹⁷ take 8.39 × 10⁸ seconds ≈ 26.6 years. Length and alphabet size matter enormously, and a slow hash function (many iterations) cuts the guessing rate further.",
  },
  {
    id: "se-l-overflow",
    kapittel: "security",
    type: "langsvar",
    sporsmal:
      "Explain how a stack buffer overflow can be used to take control of a program, and describe three defences. Rewrite a function that reads a name with gets so that it is safe.",
    modellkode: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[16];
    if (fgets(name, sizeof name, stdin) == NULL)
        return 1;
    name[strcspn(name, "\\n")] = '\\0';
    printf("Hello, %s\\n", name);
    return 0;
}`,
    modellsvar:
      "A local array lies on the stack, below the saved frame pointer and the return address of the function. gets copies input without checking the size, so input longer than the buffer overwrites what lies above it: other local variables, then the return address. An attacker who controls the bytes sets the return address to code of their choice: shellcode placed in the buffer itself, or existing code such as a libc function (return-to-libc) or chains of instruction snippets (ROP). When the function returns, it jumps there. Defences: 1) Bounds-checked input (fgets with sizeof, snprintf), which removes the bug itself. 2) Stack canary: a random value before the return address is checked before return, and the program aborts if it changed. 3) Non-executable stack (NX), so injected code cannot run. 4) ASLR, which randomises where stack, heap and libraries are, so the attacker does not know where to jump. Canaries, NX and ASLR raise the cost but do not fix the bug: an overflow that only changes a local variable still works. In the fixed code fgets reads at most 15 characters plus '\\0', and the newline is removed.",
    kriterier: [
      "Layout: the buffer is below the saved return address on the stack",
      "gets writes past the buffer and overwrites the return address",
      "Control: jump to injected code, or return-to-libc/ROP",
      "Three defences explained (fgets/bounds, canary, NX, ASLR)",
      "Correct rewrite with fgets(buf, sizeof buf, stdin)",
    ],
    poeng: 10,
    forklaring: "Builds on the security exercise and Hailperin 11.5 (cited in the topic guide). The rewritten program compiles with -Wall -Wextra -Werror.",
  },
];

/** Normaliserer et svar før sammenligning: små bokstaver, komma som desimaltegn, «0x» valgfritt,
 *  luft samlet per linje og tomme linjer fjernet. Brukes både av quizen og av verifiseringsscriptet. */
export const norm = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/,/g, ".")
    .replace(/\b0x(?=[0-9a-f])/g, "")
    .split("\n")
    .map((l) => l.trim().replace(/\s+/g, " "))
    .filter(Boolean)
    .join("\n");

export const feltRiktig = (input: string, svar: string[]) => svar.some((s) => norm(s) === norm(input));
