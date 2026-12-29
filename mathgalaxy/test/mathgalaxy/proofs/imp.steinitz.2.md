# 逐个换入线性无关向量，再删除多余的生成向量
`imp.steinitz` · 推出 · strong 边 · 根 `../`

`def.linear-independence` 线性无关 + `def.linear-span` 线性张成 + `prop.vector-scalar-laws` 零标量、零向量与非零数乘 → `thm.steinitz` Steinitz 交换引理

若 $k<n$，把 $v_{k+1}$ 用这组向量表出。至少一个剩余原向量的系数非零，否则 $v_{k+1}$ 属于前 $k$ 个向量的张成空间，与无关性矛盾。因此 $k<m$。由 `prop.vector-scalar-laws`，乘以该系数的逆便可解出这个原向量，所以它是 $v_{k+1}$ 与其余向量的线性组合，用 $v_{k+1}$ 替换它仍生成 $V$。如此必能换满 $n$

> 续见 proofs/imp.steinitz.3.md
