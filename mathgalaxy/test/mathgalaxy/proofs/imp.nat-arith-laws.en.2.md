# imp.nat-arith-laws · implication · draft translation

**③ Commutativity $m + n = n + m$** (induction on $n$): the case $n = 0$ is ①. Inductive step:

$$m + S(n) = S(m + n) = S(n + m) = n + S(m) = S(n) + m,$$

where in the last two steps the recursion formula first rewrites $S(n+m)$ as $n+S(m)$, and then ② gives $S(n)+m$.

**④ Associativity**: induction on $k$. For zero both sides are $m+n$; the successor step follows from the recursion for addition and the induction hypothesis: $(m+n)+S(k)=S((m+n)+k)=S(m+(n+k))=m+(n+S(k))$.

> continued in proofs/imp.nat-arith-laws.en.3.md
