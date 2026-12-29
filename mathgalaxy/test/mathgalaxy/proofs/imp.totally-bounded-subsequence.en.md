# imp.totally-bounded-subsequence · implication · draft translation

def.complete + def.totally-bounded + ax.choice ⇒ prop.totally-bounded-subsequence

Extract subsequences from finite nets and construct a separated sequence for the converse

**Step 1: total boundedness gives a Cauchy subsequence.** Take any sequence $(x_n)$ and start with all positive integers $I_0$. Suppose $I_{k-1}$ is infinite. Take a finite cover by balls of radius $1/(2k)$. One ball contains infinitely many terms indexed by $I_{k-1}$. Choose the index of one such term. The triangle inequality gives that distances between any two points in the same ball are strictly less than the diameter bound $1/k$. Hence there is $p\in I_{k-1}$ such that

$$I_k=\{n\in I_{k-1}:d(x_n,x_p)<1/k\}$$

> continued in proofs/imp.totally-bounded-subsequence.en.2.md
