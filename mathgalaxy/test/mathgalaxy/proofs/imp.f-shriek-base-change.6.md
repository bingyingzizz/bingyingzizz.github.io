# 仿射情形 + 基变换
`imp.f-shriek-base-change` · 推出 · strong 边 · 根 `../`

`thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `lem.shriek-affine-line` 仿射直线的紧支撑推前与例外拉回 + `prop.dimension-shift` 维数转移 + `prop.adjunction-composition` 伴随的复合 → `prop.f-shriek-base-change` 例外拉回的扭转与基变换

**仿射直线。** 对 $p:C\to D=C[T]$，采用 `lem.shriek-affine-line`。这里仅引用命题 11.4 证明中的多项式计算。$C\to C[T]$ 来自 $\mathbb Z\to\mathbb Z[T]$ 的基变换，后者平坦，故满足模型的 Tor 条件。令 $Q_C=C((T^{-1}))/C[T]$。紧支撑推前由与 $Q_C[-1]$ 在 $(D,C)_\blacksquare$ 上作导出张量积给出。该计算给出
$$p^!M\simeq p^*M[1],\qquad p^!C\simeq\underline{\operatorname{RHom}}_C(Q_C,C)[1]\simeq D[1].$$
这里的对偶用多项式与负次幂

> 续见 proofs/imp.f-shriek-base-change.7.md
