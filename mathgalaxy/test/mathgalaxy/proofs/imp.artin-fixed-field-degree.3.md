# 线性相关上界与自同构无关性下界
`imp.artin-fixed-field-degree` · 推出 · strong 边 · 根 `../`

`prop.fixed-field-order` 不动域与子群包含反向 + `thm.steinitz` Steinitz 交换引理 + `lem.dedekind-independence` Dedekind 特征标线性无关定理 + `prop.prime-subfield` 域的特征与素域分类 → `thm.artin-fixed-field-degree` Artin 不动域定理

**自同构的无关性。** 将彼此不同的域自同构限制到 $K^\times$ 上，得到两两不同的乘法群同态。由 Dedekind 线性无关定理，它们在 $K^\times$ 上线性无关，从而在整个 $K$ 上也线性无关。

**下界。** 设 $d=[K:F]$，并假设 $K$ 在 $F$ 上有 $d+1$ 个互异自同构。它们在一组 $F$-基上的取值构成 $K^d$ 中的 $d+1$ 个向量，因而线性相关；由 $F$-线性，同一关系在整个 $K$ 上成立，与无关性矛盾。所以 $F$ 上的自同构至多有 $d$ 个。

由于 $H$ 由这样的自同构组成，$n\le|\operatorname{Aut}_F(K)|\le d\le n$。故 $[K:F]=n$ 且 $\operatorname{Aut}_F(K)=H$。 ∎
