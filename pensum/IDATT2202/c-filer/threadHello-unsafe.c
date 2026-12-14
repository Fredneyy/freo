#include <stdio.h>
#include <pthread.h>
#define NTHREADS 1000
pthread_t threads[NTHREADS];

int bankbalance = 100;

void *go (void *n) {
    printf("Hello from thread %ld\n", (long)n);
    // lock
    bankbalance += (long)n;
    // unlock
    pthread_exit(100 + n);
    // REACHED?
}

int main() {
    long i;
    for (i = 0; i < NTHREADS; i++)  pthread_create(&threads[i], NULL, go, (void*)i);
    for (i = NTHREADS-1; i >= 0; i--) {
        long exitValue;
        pthread_join(threads[i], (void*)&exitValue);
        printf("Thread %ld returned with %ld\n", i, exitValue);
    }
    printf("Main thread done.\n");
    printf("Bank balance = %d\n", bankbalance);
    return 0;
}