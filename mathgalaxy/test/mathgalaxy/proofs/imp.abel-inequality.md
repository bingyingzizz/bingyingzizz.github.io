# 分部求和后利用单调性把差分和裂项
`imp.abel-inequality` · 推出 · strong 边 · 根 `../`

`lem.abel-summation` Abel 求和（分部求和） → `lem.abel-inequality` Abel 不等式

在 `lem.abel-summation` 中以 $b_k$ 作被累加项、$a_k$ 作权，得

$$\sum_{k=1}^{m}a_kb_k=B_ma_m-\sum_{k=1}^{m-1}B_k(a_{k+1}-a_k).$$

由单调性，各差 $a_{k+1}-a_k$ 同号，故 $\sum_{k=1}^{m-1}\lvert a_{k+1}-a_k\rvert=\lvert a_m-a_1\rvert$。于是左端的绝对值不超过

$$M\lvert a_m\rvert+M\lvert a_m-a_1\rvert\le M\bigl(\lvert a_1\rvert+2\lvert a_m\rvert\bigr).$$

∎
