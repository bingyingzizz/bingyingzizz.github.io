# 在逗号范畴上取极限，造出泛箭头
`imp.saft` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.adjunction-universal-arrows` 泛箭头与伴随 + `def.universal-arrow` 泛箭头 + `def.preserves-limit` 保极限的函子 + `def.final-initial` 终对象 / 始对象 + `def.limit` 极限/余极限 + `def.comma-category` 逗号范畴 → `thm.saft` 伴随函子定理

**断言：$(F(X), \eta_{X})$ 是 $X \downarrow G$ 的始对象。** 存在性：对任意 $(Y_{0}, f)$，$\pi := \pi_{(Y_{0},f)} : F(X)\to Y_{0}$ 满足 $G(\pi)\eta_{X}=f$，即是 $(F(X),\eta_{X}) \to (Y_{0}, f)$ 的态射。

> 续见 proofs/imp.saft.7.md
