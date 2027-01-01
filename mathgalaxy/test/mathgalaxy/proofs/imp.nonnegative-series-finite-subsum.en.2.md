# imp.nonnegative-series-finite-subsum · implication · draft translation

By `prop.extended-real-complete-order`, the sets of nonnegative numbers involved have suprema in the extended real numbers. Put $S=\sup_N\sum_{n=1}^N a_n$. Take any finite subset $F\subseteq\mathbb Z_{>0}$. If $F=\emptyset$, its sum is $0\le S$. Otherwise put $N=\max F$. By nonnegativity,
$$\sum_{n\in F}a_n\le\sum_{n=1}^N a_n\le S.$$
Thus the supremum of all finite subsums is at most $S$. Conversely, every initial segment $\{1,\ldots,N\}$ is finite and its sum is included among all finite subsums, so $S$ is at most the supremum of all finite subsums. Equality follows.

> continued in proofs/imp.nonnegative-series-finite-subsum.en.3.md
