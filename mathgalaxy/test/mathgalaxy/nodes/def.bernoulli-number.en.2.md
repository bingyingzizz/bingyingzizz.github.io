# Bernoulli number　`def.bernoulli-number`
English entry · root `../`
[in graph](../#n=def.bernoulli-number)　·　[Chinese page (authoritative)](./def.bernoulli-number.md)

## Statement · **draft**
The **Bernoulli numbers** $B_n$ are determined by $B_0=1$ and the recurrence
$$\sum_{k=0}^{n}\binom{n+1}{k}B_k=0\qquad(n\ge1)$$
At each step the coefficient of $B_n$ is $n+1$, so $B_n$ can be determined uniquely. The corresponding **Bernoulli polynomials** are polynomials with rational coefficients (see `def.polynomial`) defined by
$B_n(x)=\sum_{k=0}^n\binom{n}{k}B_k x^{n-k}.$

## Notes · **reviewed**
For the generating function, vanishing of odd-indexed terms of index at least three, and polynomial identities, see `prop.bernoulli-identities`.

> continued in nodes/def.bernoulli-number.en.3.md
