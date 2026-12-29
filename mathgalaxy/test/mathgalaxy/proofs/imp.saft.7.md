# 在逗号范畴上取极限，造出泛箭头
`imp.saft` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.adjunction-universal-arrows` 泛箭头与伴随 + `def.universal-arrow` 泛箭头 + `def.preserves-limit` 保极限的函子 + `def.final-initial` 终对象 / 始对象 + `def.limit` 极限/余极限 + `def.comma-category` 逗号范畴 → `thm.saft` 伴随函子定理

唯一性。令 $A=(F(X),\eta_X)$。每个投影 $\pi_B:A\to B$ 都是逗号范畴中的态射。对该态射应用极限锥相容性，得 $\pi_B\pi_A=\pi_B$。由极限泛性质的唯一性，$\pi_A=1_{F(X)}$。对任意逗号范畴中的态射 $u:A\to B$ 再用相容性，便有 $u=u\pi_A=\pi_B$。

> 续见 proofs/imp.saft.8.md
