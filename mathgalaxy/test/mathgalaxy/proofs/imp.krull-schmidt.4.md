# 用局部性匹配直和项，再对同一个子表示取商
`imp.krull-schmidt` · 推出 · strong 边 · 根 `../`

`def.indecomposable-representation` 不可分解表示 + `lem.iso-factorization` 同构因子引理 + `lem.endomorphism-local` 自同态环是局部环 + `prop.quotient-representation-construction` 商表示的良定义与投影 → `thm.krull-schmidt` Krull–Schmidt 定理

**换掉一项再取商。** 记 $U=\ker p=\bigoplus_{i>1}V_i$。对任意 $x\in V$，由于 $p|_{W_1}$ 是同构，恰有一个 $w\in W_1$ 满足 $p(w)=p(x)$。于是 $x=w+(x-w)$ 且 $x-w\in U$，分解唯一。这说明 $V=W_1\oplus U$。取商投影 $V\to V/W_1$。它是交织映射，限制在 $W_1$ 的任一不变补空间上仍交织，并且每个陪集在该补空间中恰好有一个代表。因此有
$$\bigoplus_{i>1}V_i=U\cong V/W_1\cong\bigoplus_{j>1}W_j.$$
借同构把两组剩余项放在同一个

> 续见 proofs/imp.krull-schmidt.5.md
