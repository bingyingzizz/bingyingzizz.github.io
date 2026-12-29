# 在单位球面上极大化二次型，再对正交补归纳
`imp.spectral-theorem` · 推出 · strong 边 · 根 `../`

`def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.orthogonal-splitting` 有限维子空间的正交分解 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `thm.spectral-theorem` 谱定理（实对称）

$\mu\langle x,u\rangle=\langle Tx,u\rangle=\langle x,Tu\rangle=\lambda\langle x,u\rangle$，故 $x\in U^\perp$。这样，限制到正交补既保留其他特征子空间的全部向量，又排除了 $\lambda$ 的非零特征向量。
3. **归纳**：$T|_{U^{\perp}}$ 仍自伴，对 $\dim U^{\perp} < \dim V$ 用归纳假设，得 $U^{\perp} = E_{\lambda_2}\oplus\cdots$（两两正交）。

> 续见 proofs/imp.spectral-theorem.5.md
