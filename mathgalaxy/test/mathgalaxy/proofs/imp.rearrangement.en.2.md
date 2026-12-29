# imp.rearrangement · implication · reviewed translation

By `thm.absolute-implies-convergent`, the original series has sum $S$. Given $\varepsilon>0$, choose $M$ such that $\sum_{n>M}|a_n|<\varepsilon/2$. Write $S_M=\sum_{n=1}^M a_n$; applying the same theorem to the tail series gives $|S-S_M|<\varepsilon/2$.

Let $K=\max_{1\le j\le M}\sigma^{-1}(j)$. Whenever $k\ge K$, the rearranged partial sum $T_k$ contains each of the first $M$ terms of the original series exactly once. By `prop.complex-triangle`,
$$|T_k-S_M|\le\sum_{\substack{j\le k\\\sigma(j)>M}} |a_{\sigma(j)}|\le\sum_{n>M}|a_n|<\varepsilon/2.$$
Hence $|T_k-S|<\varepsilon$, so the rearranged sum equals $S$.

[Chinese original](./imp.rearrangement.md)
