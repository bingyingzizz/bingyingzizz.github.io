# 线性相关上界与自同构无关性下界
`imp.artin-fixed-field-degree` · 推出 · strong 边 · 根 `../`

`prop.fixed-field-order` 不动域与子群包含反向 + `thm.steinitz` Steinitz 交换引理 + `lem.dedekind-independence` Dedekind 特征标线性无关定理 + `prop.prime-subfield` 域的特征与素域分类 → `thm.artin-fixed-field-degree` Artin 不动域定理

逐分量作用 $\tau\in H$。因 $\tau\sigma_i$ 遍历 $H$，这同时置换了所有列的行。撤销这个公共的行置换得 $v_j=\sum_{k\in I}\tau(c_k)v_k$。唯一性给出 $\tau(c_k)=c_k$，所以 $c_k\in F$。读取 $\mathrm{id}$ 所在的行，得到 $u_j=\sum_{k\in I}c_ku_k$。因 $j\notin I$，这是非平凡的 $F$-线性关系。所以 $K$ 中任意 $n+1$ 个元素在 $F$ 上线性相关。

**有限基。** 在可能的情况下，逐个向一个 $F$-无关族中添加元素；过程在至多 $n$ 个元素处停止，而极大无关族张成全空间。故 $[K:F]\le n$。

> 续见 proofs/imp.artin-fixed-field-degree.3.md
