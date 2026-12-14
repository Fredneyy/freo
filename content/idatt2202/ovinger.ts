// C practice: små programmer studenten skriver selv. Engelsk, som kursmateriellet.
// Hver løsning kompileres og kjøres av scripts/verifiser-idatt2202.mjs (gcc:14, -Wall -Wextra -Werror -std=c17 -pthread),
// med args og inndata under, og utskriften sammenlignes med forventet.

export type Ovelse = {
  id: string;
  kapittel: string;
  tittel: string;
  oppgave: string;
  /** Kode å starte fra eller rette («find the bug»). Kompileres ikke. */
  start?: string;
  hint: string[];
  /** [funksjon, man-seksjon] */
  man: [string, string][];
  losning: string;
  /** Kommandolinjeargumenter i testkjøringen (uten mellomrom i hvert argument). */
  args?: string[];
  /** Sendes på stdin i testkjøringen. */
  inndata?: string;
  /** Utskrift fra testkjøringen. */
  forventet: string;
};

export const manLenke = (navn: string, seksjon: string) => `https://man7.org/linux/man-pages/man${seksjon}/${navn}.${seksjon}.html`;

export const ovinger: Ovelse[] = [
  {
    id: "sum-args",
    kapittel: "process-api",
    tittel: "Sum the command-line arguments",
    oppgave:
      "Write a program sum that adds all its command-line arguments as integers and prints the total. If an argument is not a valid integer, print an error to stderr and exit with status 1. Example: ./sum 3 4 35 prints 42.",
    hint: [
      "argv[0] is the program name, so the numbers are argv[1] … argv[argc − 1].",
      "atoi cannot tell «0» from «abc». strtol sets an end pointer: if it does not point at '\\0', the argument had junk in it.",
    ],
    man: [["strtol", "3"], ["fprintf", "3"], ["exit", "3"]],
    losning: `#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    long sum = 0;
    for (int i = 1; i < argc; i++) {
        char *end;
        long v = strtol(argv[i], &end, 10);
        if (*argv[i] == '\\0' || *end != '\\0') {
            fprintf(stderr, "%s: not an integer: %s\\n", argv[0], argv[i]);
            exit(1);
        }
        sum += v;
    }
    printf("%ld\\n", sum);
    return 0;
}`,
    args: ["3", "4", "35"],
    forventet: "42\n",
  },
  {
    id: "fork-status",
    kapittel: "process-api",
    tittel: "Children report through their exit status",
    oppgave:
      "Write a program that takes a number n as argument and forks n children. Child i (0 ≤ i < n) exits with status i * i. The parent waits for all children, adds up their exit statuses, and prints «sum of exit statuses: S». With n = 4 the output is «sum of exit statuses: 14».",
    hint: [
      "The child must exit right away; otherwise it continues the loop and forks children of its own.",
      "wait(&status) returns the child's pid, and WEXITSTATUS(status) gives the value passed to exit. Only the low 8 bits survive, so keep the values below 256.",
      "Loop with while (wait(&status) > 0) until wait returns −1 (no children left).",
    ],
    man: [["fork", "2"], ["wait", "2"], ["exit", "3"], ["strtol", "3"]],
    losning: `#include <stdio.h>
#include <stdlib.h>
#include <sys/types.h>
#include <sys/wait.h>
#include <unistd.h>

int main(int argc, char *argv[]) {
    if (argc != 2) {
        fprintf(stderr, "usage: %s n\\n", argv[0]);
        return 1;
    }
    int n = (int)strtol(argv[1], NULL, 10);
    for (int i = 0; i < n; i++) {
        pid_t pid = fork();
        if (pid == -1) {
            perror("fork");
            return 1;
        }
        if (pid == 0)
            exit(i * i);
    }
    int status, sum = 0;
    while (wait(&status) > 0)
        if (WIFEXITED(status))
            sum += WEXITSTATUS(status);
    printf("sum of exit statuses: %d\\n", sum);
    return 0;
}`,
    args: ["4"],
    forventet: "sum of exit statuses: 14\n",
  },
  {
    id: "run",
    kapittel: "process-api",
    tittel: "A one-shot shell: fork, exec, wait",
    oppgave:
      "Write a program run that runs the command given in its arguments and then reports how it ended. ./run echo hi there should print «hi there» (from echo) followed by «exit status 0». If the program cannot be started, print an error with perror and report exit status 127, like a real shell.",
    hint: [
      "execvp(argv[1], &argv[1]) runs the program with the rest of the arguments; the array is already NULL-terminated, because argv[argc] is NULL.",
      "Code after execvp only runs if exec failed. Use _exit(127) there, so the child does not flush stdio buffers it inherited from the parent.",
      "waitpid(pid, &status, 0), then WIFEXITED and WEXITSTATUS.",
    ],
    man: [["fork", "2"], ["execvp", "3"], ["waitpid", "2"], ["_exit", "2"], ["perror", "3"]],
    losning: `#include <stdio.h>
#include <sys/types.h>
#include <sys/wait.h>
#include <unistd.h>

int main(int argc, char *argv[]) {
    if (argc < 2) {
        fprintf(stderr, "usage: %s command [args...]\\n", argv[0]);
        return 1;
    }
    pid_t pid = fork();
    if (pid == -1) {
        perror("fork");
        return 1;
    }
    if (pid == 0) {
        execvp(argv[1], &argv[1]);
        perror(argv[1]);
        _exit(127);
    }
    int status;
    waitpid(pid, &status, 0);
    if (WIFEXITED(status))
        printf("exit status %d\\n", WEXITSTATUS(status));
    else
        printf("killed by signal %d\\n", WTERMSIG(status));
    return 0;
}`,
    args: ["echo", "hi", "there"],
    forventet: "hi there\nexit status 0\n",
  },
  {
    id: "pipe-sum",
    kapittel: "process-api",
    tittel: "Send numbers through a pipe",
    oppgave:
      "The parent creates a pipe and forks. The parent writes the integers 1 to 10 into the pipe (as binary ints, with write) and closes its write end. The child reads ints until end of file, adds them up and prints «child: sum = 55». The parent waits for the child and then prints «parent: done».",
    hint: [
      "pipe(fd) gives fd[0] for reading and fd[1] for writing. Both processes get both ends after fork.",
      "The child must close fd[1] before reading. Otherwise read never returns 0, because a write end is still open (its own).",
      "write(fd[1], &i, sizeof i) and read(fd[0], &v, sizeof v) == sizeof v.",
    ],
    man: [["pipe", "2"], ["fork", "2"], ["read", "2"], ["write", "2"], ["close", "2"], ["wait", "2"]],
    losning: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int fd[2];
    if (pipe(fd) == -1) {
        perror("pipe");
        return 1;
    }
    pid_t pid = fork();
    if (pid == 0) {
        close(fd[1]);
        int v, sum = 0;
        while (read(fd[0], &v, sizeof v) == (ssize_t)sizeof v)
            sum += v;
        close(fd[0]);
        printf("child: sum = %d\\n", sum);
        return 0;
    }
    close(fd[0]);
    for (int i = 1; i <= 10; i++)
        write(fd[1], &i, sizeof i);
    close(fd[1]);
    wait(NULL);
    printf("parent: done\\n");
    return 0;
}`,
    forventet: "child: sum = 55\nparent: done\n",
  },
  {
    id: "pipeline",
    kapittel: "process-api",
    tittel: "Build a pipeline: echo … | wc -w",
    oppgave:
      "Write a program that does what the shell does for echo hello operating systems | wc -w: create a pipe, fork two children, connect the first child's stdout and the second child's stdin to the pipe with dup2, and exec echo and wc. The parent waits for both. The output is 3.",
    hint: [
      "In the first child: dup2(fd[1], STDOUT_FILENO), then close both pipe ends, then execlp(\"echo\", \"echo\", …, (char *)NULL).",
      "In the second child: dup2(fd[0], STDIN_FILENO), close both ends, execlp(\"wc\", \"wc\", \"-w\", (char *)NULL).",
      "The parent must close both ends too, or wc waits forever for more input.",
    ],
    man: [["pipe", "2"], ["dup2", "2"], ["execlp", "3"], ["close", "2"], ["waitpid", "2"]],
    losning: `#include <stdio.h>
#include <stdlib.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int fd[2];
    if (pipe(fd) == -1) {
        perror("pipe");
        return 1;
    }
    if (fork() == 0) {
        dup2(fd[1], STDOUT_FILENO);
        close(fd[0]);
        close(fd[1]);
        execlp("echo", "echo", "hello", "operating", "systems", (char *)NULL);
        perror("echo");
        _exit(127);
    }
    if (fork() == 0) {
        dup2(fd[0], STDIN_FILENO);
        close(fd[0]);
        close(fd[1]);
        execlp("wc", "wc", "-w", (char *)NULL);
        perror("wc");
        _exit(127);
    }
    close(fd[0]);
    close(fd[1]);
    while (wait(NULL) > 0)
        ;
    return 0;
}`,
    forventet: "3\n",
  },
  {
    id: "mini-wc",
    kapittel: "storage",
    tittel: "Count lines, words and bytes with read()",
    oppgave:
      "Write a small wc that reads standard input with read() (not stdio) in blocks of 4096 bytes and prints the number of lines, words and bytes, separated by spaces. A word is a sequence of characters that are not space, tab or newline. With the three lines «the quick brown fox», «jumps over» and «the lazy dog» as input it prints «3 9 44».",
    hint: [
      "read(STDIN_FILENO, buf, sizeof buf) returns the number of bytes read, 0 at end of file and −1 on error. It may return fewer bytes than asked.",
      "Count a word when you go from «outside a word» to «inside a word». Keep that state across blocks: a word can be split between two reads.",
    ],
    man: [["read", "2"], ["isspace", "3"]],
    losning: `#include <stdio.h>
#include <unistd.h>

int main(void) {
    char buf[4096];
    long lines = 0, words = 0, bytes = 0;
    int in_word = 0;
    ssize_t n;
    while ((n = read(STDIN_FILENO, buf, sizeof buf)) > 0) {
        for (ssize_t i = 0; i < n; i++) {
            char c = buf[i];
            if (c == '\\n')
                lines++;
            if (c == ' ' || c == '\\t' || c == '\\n') {
                in_word = 0;
            } else if (!in_word) {
                in_word = 1;
                words++;
            }
        }
        bytes += n;
    }
    if (n == -1) {
        perror("read");
        return 1;
    }
    printf("%ld %ld %ld\\n", lines, words, bytes);
    return 0;
}`,
    inndata: "the quick brown fox\njumps over\nthe lazy dog\n",
    forventet: "3 9 44\n",
  },
  {
    id: "thread-sum",
    kapittel: "threads",
    tittel: "Split a sum over four threads",
    oppgave:
      "Fill an array with the numbers 1 to 1000. Start 4 threads; each sums its own quarter of the array. Pass each thread a struct with its range and a field for the result. main joins the threads, adds the partial sums and prints «total = 500500».",
    hint: [
      "Give every thread its own struct (an array of 4 structs). Passing the address of one loop variable to all threads is a classic bug: they all see the last value.",
      "No lock is needed when each thread writes only its own struct and main reads it after pthread_join.",
    ],
    man: [["pthread_create", "3"], ["pthread_join", "3"]],
    losning: `#include <pthread.h>
#include <stdio.h>

#define N 1000
#define THREADS 4

static int numbers[N];

struct part {
    int from, to;   /* half-open range [from, to) */
    long sum;
};

static void *sum_part(void *arg) {
    struct part *p = arg;
    p->sum = 0;
    for (int i = p->from; i < p->to; i++)
        p->sum += numbers[i];
    return NULL;
}

int main(void) {
    for (int i = 0; i < N; i++)
        numbers[i] = i + 1;

    pthread_t t[THREADS];
    struct part parts[THREADS];
    for (int i = 0; i < THREADS; i++) {
        parts[i].from = i * N / THREADS;
        parts[i].to = (i + 1) * N / THREADS;
        pthread_create(&t[i], NULL, sum_part, &parts[i]);
    }
    long total = 0;
    for (int i = 0; i < THREADS; i++) {
        pthread_join(t[i], NULL);
        total += parts[i].sum;
    }
    printf("total = %ld\\n", total);
    return 0;
}`,
    forventet: "total = 500500\n",
  },
  {
    id: "race-fix",
    kapittel: "synchronisation",
    tittel: "Find and fix the race",
    oppgave:
      "The program below should print «balance = 0»: two threads each make 100000 deposits and 100000 withdrawals of 1. Run it a few times: the result varies. Explain why, and fix it with a pthread mutex so the result is always 0. Keep the critical section as small as possible.",
    start: `#include <pthread.h>
#include <stdio.h>

#define ROUNDS 100000

long balance = 0;

void *deposit(void *arg) {
    (void)arg;
    for (int i = 0; i < ROUNDS; i++)
        balance = balance + 1;
    return NULL;
}

void *withdraw(void *arg) {
    (void)arg;
    for (int i = 0; i < ROUNDS; i++)
        balance = balance - 1;
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, deposit, NULL);
    pthread_create(&b, NULL, withdraw, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("balance = %ld\\n", balance);
    return 0;
}`,
    hint: [
      "balance = balance + 1 is a load, an add and a store. If the other thread stores in between, one update is lost.",
      "One global pthread_mutex_t initialised with PTHREAD_MUTEX_INITIALIZER, locked around the single update in both loops.",
    ],
    man: [["pthread_mutex_lock", "3"], ["pthread_mutex_init", "3"]],
    losning: `#include <pthread.h>
#include <stdio.h>

#define ROUNDS 100000

long balance = 0;
pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

void *deposit(void *arg) {
    (void)arg;
    for (int i = 0; i < ROUNDS; i++) {
        pthread_mutex_lock(&lock);
        balance = balance + 1;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

void *withdraw(void *arg) {
    (void)arg;
    for (int i = 0; i < ROUNDS; i++) {
        pthread_mutex_lock(&lock);
        balance = balance - 1;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, deposit, NULL);
    pthread_create(&b, NULL, withdraw, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("balance = %ld\\n", balance);
    return 0;
}`,
    forventet: "balance = 0\n",
  },
  {
    id: "bounded-buffer",
    kapittel: "synchronisation",
    tittel: "Producer and consumer with a bounded buffer",
    oppgave:
      "Implement a bounded buffer of 4 ints with one mutex and two condition variables (not_full, not_empty). A producer thread puts the numbers 1 to 20 into the buffer; a consumer thread takes 20 numbers out and adds them up. main joins both and prints «sum = 210».",
    hint: [
      "Keep count, in and out next to the array, and protect all of them with the mutex.",
      "put: while (count == SIZE) pthread_cond_wait(&not_full, &lock); … signal not_empty. get is the mirror image.",
      "Use while, not if: when a waiter wakes up, the buffer may already have changed (Mesa semantics).",
    ],
    man: [["pthread_mutex_lock", "3"], ["pthread_cond_wait", "3"], ["pthread_cond_signal", "3"], ["pthread_create", "3"]],
    losning: `#include <pthread.h>
#include <stdio.h>

#define SIZE 4
#define ITEMS 20

static int buf[SIZE];
static int count = 0, in = 0, out = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t not_full = PTHREAD_COND_INITIALIZER;
static pthread_cond_t not_empty = PTHREAD_COND_INITIALIZER;

static void put(int v) {
    pthread_mutex_lock(&lock);
    while (count == SIZE)
        pthread_cond_wait(&not_full, &lock);
    buf[in] = v;
    in = (in + 1) % SIZE;
    count++;
    pthread_cond_signal(&not_empty);
    pthread_mutex_unlock(&lock);
}

static int get(void) {
    pthread_mutex_lock(&lock);
    while (count == 0)
        pthread_cond_wait(&not_empty, &lock);
    int v = buf[out];
    out = (out + 1) % SIZE;
    count--;
    pthread_cond_signal(&not_full);
    pthread_mutex_unlock(&lock);
    return v;
}

static void *producer(void *arg) {
    (void)arg;
    for (int i = 1; i <= ITEMS; i++)
        put(i);
    return NULL;
}

static void *consumer(void *arg) {
    long *sum = arg;
    for (int i = 0; i < ITEMS; i++)
        *sum += get();
    return NULL;
}

int main(void) {
    pthread_t p, c;
    long sum = 0;
    pthread_create(&p, NULL, producer, NULL);
    pthread_create(&c, NULL, consumer, &sum);
    pthread_join(p, NULL);
    pthread_join(c, NULL);
    printf("sum = %ld\\n", sum);
    return 0;
}`,
    forventet: "sum = 210\n",
  },
  {
    id: "ping-pong",
    kapittel: "synchronisation",
    tittel: "Ping-pong with two semaphores",
    oppgave:
      "Write a program with two threads: one prints «ping» and the other «pong», three times each. Use two POSIX semaphores so that the output always alternates, starting with ping: ping, pong, ping, pong, ping, pong (one per line).",
    hint: [
      "One semaphore per turn: ping_turn starts at 1, pong_turn at 0.",
      "ping: sem_wait(&ping_turn); print; sem_post(&pong_turn). pong does the opposite.",
      "Unnamed semaphores (sem_init) work on Linux but not on macOS, where sem_init is deprecated and fails. Compile and run on Linux.",
    ],
    man: [["sem_init", "3"], ["sem_wait", "3"], ["sem_post", "3"], ["pthread_create", "3"]],
    losning: `#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>

static sem_t ping_turn, pong_turn;

static void *ping(void *arg) {
    (void)arg;
    for (int i = 0; i < 3; i++) {
        sem_wait(&ping_turn);
        printf("ping\\n");
        sem_post(&pong_turn);
    }
    return NULL;
}

static void *pong(void *arg) {
    (void)arg;
    for (int i = 0; i < 3; i++) {
        sem_wait(&pong_turn);
        printf("pong\\n");
        sem_post(&ping_turn);
    }
    return NULL;
}

int main(void) {
    sem_init(&ping_turn, 0, 1);
    sem_init(&pong_turn, 0, 0);
    pthread_t a, b;
    pthread_create(&b, NULL, pong, NULL);
    pthread_create(&a, NULL, ping, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    sem_destroy(&ping_turn);
    sem_destroy(&pong_turn);
    return 0;
}`,
    forventet: "ping\npong\nping\npong\nping\npong\n",
  },
  {
    id: "gets-fix",
    kapittel: "security",
    tittel: "Remove the buffer overflow",
    oppgave:
      "The program below greets the user. Explain why it is unsafe, and rewrite it so that a long input can never overflow the buffer. Strip the trailing newline. With the input «Ada» it prints «Hello, Ada!».",
    start: `#include <stdio.h>

int main(void) {
    char name[16];
    printf("Name: ");
    gets(name);
    printf("Hello, %s!\\n", name);
    return 0;
}`,
    hint: [
      "gets does not know how big name is, and it was removed from C11; a modern gcc warns that it is dangerous.",
      "fgets(name, sizeof name, stdin) reads at most 15 characters plus '\\0' and keeps the newline. name[strcspn(name, \"\\n\")] = '\\0' removes it.",
    ],
    man: [["fgets", "3"], ["gets", "3"], ["strcspn", "3"]],
    losning: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[16];
    printf("Name: ");
    if (fgets(name, sizeof name, stdin) == NULL)
        return 1;
    name[strcspn(name, "\\n")] = '\\0';
    printf("Hello, %s!\\n", name);
    return 0;
}`,
    inndata: "Ada\n",
    forventet: "Name: Hello, Ada!\n",
  },
];
