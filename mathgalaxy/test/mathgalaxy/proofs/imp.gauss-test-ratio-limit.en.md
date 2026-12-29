# imp.gauss-test-ratio-limit · implication · reviewed translation

prop.ratio-test-eventual + thm.gauss-test ⇒ cor.gauss-test-ratio-limit

Use the ratio test when the limiting ratio differs from one and Gauss's test when it equals one

Since $a_n/a_{n+1}>0$ and it tends to $\lambda$, we have $\lambda\ge0$.

If $\lambda=0$, then $a_n/a_{n+1}\to0$, hence eventually $a_{n+1}/a_n\ge1$; by `prop.ratio-test-eventual` the series diverges.

If $\lambda>0$, then $a_{n+1}/a_n\to1/\lambda$. When $\lambda>1$, $1/\lambda<1$, so the series converges; when $0<\lambda<1$, $1/\lambda>1$, so the series diverges (both use the ratio test).

> continued in proofs/imp.gauss-test-ratio-limit.en.2.md
