# 先控制绝对值，再分别积分实部与虚部的正负部分
`imp.fubini-integrable` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `prop.finite-integral-consequences` 积分有限则几乎处处有限 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `def.integral-complex` 复函数的积分 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 + `def.integral-real` 扩充实值函数的积分 + `prop.integrable-domination` 可积控制判据 → `thm.fubini-tonelli` Fubini 定理

将 $f$ 写成 $u_1-u_2+i(u_3-u_4)$，其中四项依次为实部的正、负部及虚部的正、负部。各 $u_j\le |f|$，由 `prop.integrable-domination`，均可积。对每个 $u_j$ 用 `thm.tonelli`，把内积分函数在同一个 $Z$ 上改为零，得到处处有限的可测函数 $G_j$。由 `prop.nonnegative-integral-order`，改值不影响积分，故 $\int_XG_j\,d\mu=\int u_j\,dm<\infty$。

> 续见 proofs/imp.fubini-integrable.3.md
