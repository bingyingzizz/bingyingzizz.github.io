# 线性相关上界与自同构无关性下界
`imp.artin-fixed-field-degree` · 推出 · strong 边 · 根 `../`

`prop.fixed-field-order` 不动域与子群包含反向 + `thm.steinitz` Steinitz 交换引理 + `lem.dedekind-independence` Dedekind 特征标线性无关定理 + `prop.prime-subfield` 域的特征与素域分类 → `thm.artin-fixed-field-degree` Artin 不动域定理

由域的特征与素域分类，素域中的元素都是单位元的整数倍或这类元素之商。每个域自同构都固定单位元，因而逐点固定素域。取素域作基域，由不动域的子域判据，$F$ 是 $K$ 的子域。记 $H=\{\sigma_1,\ldots,\sigma_n\}$，其中 $\sigma_1=\mathrm{id}$。

**上界。** 取 $u_1,\ldots,u_{n+1}\in K$，构造列向量 $v_j=(\sigma_i(u_j))_i\in K^n$。取一个极大的 $K$-线性无关子族。由 Steinitz 交换定理，它至多有 $n$ 个成员，所以某个列 $v_j$ 在子族之外。设所选列的指标集为 $I$。由极大性与线性无关性，$v_j=\sum_{k\in I}c_kv_k$ 且系数唯一。若 $I$ 为空，这个等式表示 $v_j=0$。

> 续见 proofs/imp.artin-fixed-field-degree.2.md
