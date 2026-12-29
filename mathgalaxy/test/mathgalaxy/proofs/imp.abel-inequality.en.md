# imp.abel-inequality · implication · reviewed translation

lem.abel-summation ⇒ lem.abel-inequality

After summation by parts, use monotonicity to telescope the sum of differences

In `lem.abel-summation` sum the terms $b_k$ with weights $a_k$ to obtain

$$\sum_{k=1}^{m}a_kb_k=B_ma_m-\sum_{k=1}^{m-1}B_k(a_{k+1}-a_k).$$

By monotonicity the differences $a_{k+1}-a_k$ all have the same weak sign, so $\sum_{k=1}^{m-1}\lvert a_{k+1}-a_k\rvert=\lvert a_m-a_1\rvert$. Thus the absolute value of the left side is bounded by

$$M\lvert a_m\rvert+M\lvert a_m-a_1\rvert\le M\bigl(\lvert a_1\rvert+2\lvert a_m\rvert\bigr).$$

∎

[Chinese original](./imp.abel-inequality.md)
