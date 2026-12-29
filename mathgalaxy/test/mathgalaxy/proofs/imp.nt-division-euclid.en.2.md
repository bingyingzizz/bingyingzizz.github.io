# imp.nt-division-euclid · implication · reviewed translation

**$r_n=\gcd(a,b)$.** By $r_{i-1}=q_ir_i+r_{i+1}$ an integer $d$ divides both $r_{i-1}$ and $r_i$ exactly when it divides both $r_i$ and $r_{i+1}$. Thus the common divisors of $a,b$ are those of $r_n$ and $r_{n+1}=0$, namely all divisors of $r_n$. In particular $r_n$ is a common divisor, and every common divisor $d$ divides $r_n$ and therefore satisfies $d\le r_n$. Thus $r_n$ is the greatest common divisor.

**Bézout.** By $r_{i+1}=r_{i-1}-q_ir_i$ and induction each $r_i$ is an integer linear combination of $a,b$, starting with $r_{-1}=\pm a$ and $r_0=\pm b$. In particular $r_n=ua+vb$. $\blacksquare$

[Chinese original](./imp.nt-division-euclid.md)
