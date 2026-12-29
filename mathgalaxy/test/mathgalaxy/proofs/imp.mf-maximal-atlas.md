# 借覆盖逐点比较新增图卡，证明极大延拓唯一
`imp.mf-maximal-atlas` · 推出 · strong 边 · 根 `../`

`def.manifold-chart` 图卡 → `prop.maximal-atlas` 极大图册

把「与 $\mathcal{A}$ 中每张卡都 $C^{\infty}$-相容的卡」全部收进来，得到 $\mathcal{A}^{+}$。逐条验证。

**关于 2（重叠处的局部分解）。** 取 $(V,\psi), (W,\theta) \in \mathcal{A}^{+}$，要证 $\theta \circ \psi^{-1}$ 光滑。

在 $V \cap W$ 上任取 $p$，由 $\mathcal{A}$ 覆盖 $M$ 取含 $p$ 的一张卡 $(U,\varphi) \in \mathcal{A}$。

在开集 $\psi(U \cap V \cap W)$（含 $\psi(p)$，含于 $\psi(V \cap W)$）上

$$\theta \circ \psi^{-1} = (\theta \circ \varphi^{-1}) \circ (\varphi \circ \psi^{-1}),$$

> 续见 proofs/imp.mf-maximal-atlas.2.md
