# dep.pcp-urysohn-lemma-metrization · implication · draft translation

For each pair $\overline{B_m}\subseteq B_n$ in the countable base, use Urysohn's lemma to choose a continuous function $f:X\to[0,1]$ equal to zero on $\overline{B_m}$ and to one on $X\setminus B_n$. Enumerate the resulting functions as $f_k$, padding with zeros if necessary. Given $x\in O$ with $O$ open, regularity allows us to choose $x\in B_m\subseteq\overline{B_m}\subseteq B_n\subseteq O$. The corresponding $f_k$ is zero at $x$ and one outside $O$. Therefore

$$d(x,y)=\sum_{k\ge1}2^{-k}|f_k(x)-f_k(y)|$$

> continued in proofs/dep.pcp-urysohn-lemma-metrization.en.3.md
