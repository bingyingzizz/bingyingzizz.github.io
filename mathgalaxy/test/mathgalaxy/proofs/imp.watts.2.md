# 由秩一自由模的比较映射诱导余核同构
`imp.watts` · 推出 · strong 边 · 根 `../`

`thm.hom-tensor-adjunction-mod` 张量与内同态的伴随 + `prop.tensor-right-exact` 张量函子右正合 + `def.exact-functor` 正合函子 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 → `thm.watts` 张量函子的刻画

取以 $M$ 的元素为基的自由模映满 $M$，再取以核的元素为基的自由模映满该核，得到正合列
$$R^{(J)}\xrightarrow{u}R^{(I)}\longrightarrow M\longrightarrow0.$$
分别施以 $-\otimes_R P$ 和 $F$。由 `prop.tensor-right-exact` 与题设，两行都右正合，且前两项的同构把 $\operatorname{im}(u\otimes1)$ 映到 $\operatorname{im}F(u)$。取商得到的同构由自然性正是 $\tau_M$。
