# 仿射情形 + 基变换
`imp.f-shriek-base-change` · 推出 · strong 边 · 根 `../`

`thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `lem.shriek-affine-line` 仿射直线的紧支撑推前与例外拉回 + `prop.dimension-shift` 维数转移 + `prop.adjunction-composition` 伴随的复合 → `prop.f-shriek-base-change` 例外拉回的扭转与基变换

写 $P=P_0\otimes_{R_0}R$。上述消解的各项在 $R_0$ 上平坦，故张量到 $R$ 后的正次数同调正是 $\operatorname{Tor}^{R_0}_i(A_0,R)$。假设保证它们消失，所以得到 $A$ 在 $P$ 上的有界有限投射消解。这一步不能只凭任意底环上的有限平坦维数得出。

> 续见 proofs/imp.f-shriek-base-change.4.md
