# imp.nat-arith-laws · implication · draft translation

**③ Commutativity: $m + n = n + m$** (induction on $n$). The case $n = 0$ is ①. For the inductive step,

$$m + S(n) = S(m + n) = S(n + m) = n + S(m) = S(n) + m,$$

In the last two steps, the recursion formula rewrites $S(n+m)$ as $n+S(m)$, and ② then gives $S(n)+m$.

**④ Associativity.** Induct on $k$. In the base case both sides are $m+n$; the successor step follows from the addition recursion and the induction hypothesis: $(m+n)+S(k)=S((m+n)+k)=S(m+(n+k))=m+(n+S(k))$.

> continued in proofs/imp.nat-arith-laws.en.3.md
