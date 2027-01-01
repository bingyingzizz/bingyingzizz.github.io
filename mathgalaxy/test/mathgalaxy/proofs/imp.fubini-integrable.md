# 先控制绝对值，再分别积分实部与虚部的正负部分
`imp.fubini-integrable` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `prop.finite-integral-consequences` 积分有限则几乎处处有限 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `def.integral-complex` 复函数的积分 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 + `def.integral-real` 扩充实值函数的积分 + `prop.integrable-domination` 可积控制判据 → `thm.fubini-tonelli` Fubini 定理

对 $|f|$ 用 `thm.tonelli`。函数 $A(x)=\int_Y|f_x|\,d\nu$ 可测且 $\int_X A\,d\mu=\int |f|\,dm<\infty$。由 `prop.finite-integral-consequences`，$Z=\{A=\infty\}$ 是可测零集。每个 $x\notin Z$ 都有 $f_x\in L^1(\nu)$。

> 续见 proofs/imp.fubini-integrable.2.md
