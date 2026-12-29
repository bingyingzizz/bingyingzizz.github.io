# imp.perfectly-normal-zero · implication · draft translation

Suppose the space is perfectly normal and express the closed set as $F=\bigcap_{n\ge1}U_n$, with each $U_n$ open. The closed sets $F$ and $X\setminus U_n$ are disjoint. By `lem.urysohn` and countable choice, take continuous functions $f_n:X\to[0,1]$ that vanish on $F$ and are one on $X\setminus U_n$. Put $f=\sum_{n\ge1}2^{-n}f_n$. The tail after the $N$-th term is at most $2^{-N}$, so the partial sums converge uniformly. By `thm.uniform-limit-continuous`, $f$ is continuous and takes values in $[0,1]$. All terms vanish on $F$, and at each point outside $F$ at least one term is strictly positive, so the zero set is exactly $F$.

> continued in proofs/imp.perfectly-normal-zero.en.3.md
