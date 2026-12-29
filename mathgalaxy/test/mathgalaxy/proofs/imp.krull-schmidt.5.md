# 用局部性匹配直和项，再对同一个子表示取商
`imp.krull-schmidt` · 推出 · strong 边 · 根 `../`

`def.indecomposable-representation` 不可分解表示 + `lem.iso-factorization` 同构因子引理 + `lem.endomorphism-local` 自同态环是局部环 + `prop.quotient-representation-construction` 商表示的良定义与投影 → `thm.krull-schmidt` Krull–Schmidt 定理

表示中，应用归纳假设，再补回已匹配的一项即得结论。

> 结论：有限维表示是有限个不可分解表示的直和。若 $\bigoplus_{i=1}^rV_i\cong\bigoplus_{j=1}^sW_j$ 且各项均不可分解，则 $r=s$，重排后 $V_i\cong W_i$。
