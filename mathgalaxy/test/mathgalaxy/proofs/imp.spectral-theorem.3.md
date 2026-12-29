# 在单位球面上极大化二次型，再对正交补归纳
`imp.spectral-theorem` · 推出 · strong 边 · 根 `../`

`def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.orthogonal-splitting` 有限维子空间的正交分解 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `thm.spectral-theorem` 谱定理（实对称）

于是 $\lambda$ 是特征值，且由 $\lambda = \langle Tv_0, v_0\rangle \in \mathbb{R}$ 知它是实数。
2. **特征子空间的不变性**：$U := E_\lambda$ 是 $T$-不变的；由**自伴性**，$U^{\perp}$ 也是 $T$-不变的：若 $w \perp U$，则对 $u \in U$，$\langle u, Tw\rangle = \langle Tu, w\rangle = \langle \lambda u, w\rangle = \lambda\langle u, w\rangle = 0$，即 $Tw \perp U$。若 $Tx=\mu x$ 且 $\mu\ne\lambda$，则对 $u\in U$ 有 

> 续见 proofs/imp.spectral-theorem.4.md
