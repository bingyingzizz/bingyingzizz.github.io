# imp.nt-bertrand · implication · draft translation

**Case one: $2 \le n \le 467$.** Every entry in the chain $2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 631$ is prime: for each entry one need only test primes up to its square root, and even the largest entry requires testing only up to $23$. Each entry after the first is less than twice its predecessor, and the last satisfies $631 > 467$. For $2 \le n \le 467$, choose the smallest prime in the chain exceeding $n$ and call it $q$. Its predecessor satisfies $p'\le n$, so $n < q < 2p' \le 2n$.

> continued in proofs/imp.nt-bertrand.en.3.md
