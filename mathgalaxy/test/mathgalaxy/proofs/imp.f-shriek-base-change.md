# 仿射情形 + 基变换
`imp.f-shriek-base-change` · 推出 · strong 边 · 根 `../`

`thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `lem.shriek-affine-line` 仿射直线的紧支撑推前与例外拉回 + `prop.dimension-shift` 维数转移 + `prop.adjunction-composition` 伴随的复合 → `prop.f-shriek-base-change` 例外拉回的扭转与基变换

**把模型化为两步。** 选取表示 $R_0\to P_0=R_0[T_1,\ldots,T_d]\twoheadrightarrow A_0$。先说明 $A_0$ 在 $P_0$ 上有有界有限投射消解。对任一环 $C$ 及 $C[T]$ 模 $M$，有正合列
$$0\to C[T]\otimes_C M\xrightarrow{T\otimes1-1\otimes T} C[T]\otimes_C M\longrightarrow M\to0.$$
末箭头是作用映射。中间箭头的单射性由最高次项看出，取余核时每个 $T^j\otimes m$ 都化为 $1\otimes T^jm$，故余核正是 $M$。把 $M$ 的平坦消解沿多项式环扩张

> 续见 proofs/imp.f-shriek-base-change.2.md
