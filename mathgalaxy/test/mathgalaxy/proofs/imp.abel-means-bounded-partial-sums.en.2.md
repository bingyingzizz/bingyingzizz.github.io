# imp.abel-means-bounded-partial-sums · implication · draft translation

Since $|c_k|r^k\le Mr^k$, comparison with a geometric series shows that $A_r$ converges absolutely. Hence the modulus of its tail is at most the sum of the moduli of the terms in that tail. For $n\ge2$ take $r=1-1/n$. Then
$$s_n-A_r=\sum_{k=1}^{n}c_k(1-r^k)-\sum_{k>n}c_kr^k.$$
Since $1-r^k\le k(1-r)$, the absolute value of the first sum is at most $Mn(1-r)=M$. The absolute value of the second sum is at most $(M/n)\sum_{k>n}r^k\le M/(n(1-r))=M$. By the triangle inequality, $|s_n-A_r|\le2M$, and hence $|s_n|\le|A_r|+2M$.

> continued in proofs/imp.abel-means-bounded-partial-sums.en.3.md
