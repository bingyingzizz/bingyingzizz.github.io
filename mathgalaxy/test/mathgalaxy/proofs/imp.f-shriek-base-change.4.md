# 仿射情形 + 基变换
`imp.f-shriek-base-change` · 推出 · strong 边 · 根 `../`

`thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `lem.shriek-affine-line` 仿射直线的紧支撑推前与例外拉回 + `prop.dimension-shift` 维数转移 + `prop.adjunction-composition` 伴随的复合 → `prop.f-shriek-base-change` 例外拉回的扭转与基变换

**闭浸入。** 对 $i:P\twoheadrightarrow A$，由 `prop.solid-shriek-laws` 的固有情形，紧支撑推前是限制标量，其右伴随用内部导出 Hom 把 $M$ 送到 $\underline{\operatorname{RHom}}_P(A,M)$。对有限自由模，对偶后张量与取 Hom 的比较就是有限直和的恒等式。取直和因子，再对有界消解逐项应用，就得到
$$i^!M\simeq\underline{\operatorname{RHom}}_P(A,P)\otimes^L_{A_\blacksquare}i^*M.$$
比较由求值给出，故与 $A$ 的作用相容。有

> 续见 proofs/imp.f-shriek-base-change.5.md
