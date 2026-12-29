# 用局部性匹配直和项，再对同一个子表示取商
`imp.krull-schmidt` · 推出 · strong 边 · 根 `../`

`def.indecomposable-representation` 不可分解表示 + `lem.iso-factorization` 同构因子引理 + `lem.endomorphism-local` 自同态环是局部环 + `prop.quotient-representation-construction` 商表示的良定义与投影 → `thm.krull-schmidt` Krull–Schmidt 定理

**匹配一项。** 设 $V=\bigoplus_{i=1}^r V_i=\bigoplus_{j=1}^s W_j$，各项均不可分解。对 $r$ 归纳。若 $r=0$，则 $V=0$，故 $s=0$。否则记 $u:V_1\to V$、$p:V\to V_1$ 为第一组分解的包含与投影，$v_j:W_j\to V$、$q_j:V\to W_j$ 为第二组的包含与投影。它们都保持代数作用。于是
$$\operatorname{id}_{V_1}=p\left(\sum_jv_jq_j\right)u=\sum_j(pv_j)(q_ju).$$
由自同态环的局部性，右侧不可能全是非单位，否则和也是非单位。重排后设第一

> 续见 proofs/imp.krull-schmidt.3.md
