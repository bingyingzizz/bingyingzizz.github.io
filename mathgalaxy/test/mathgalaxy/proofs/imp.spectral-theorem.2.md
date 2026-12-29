# 在单位球面上极大化二次型，再对正交补归纳
`imp.spectral-theorem` · 推出 · strong 边 · 根 `../`

`def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.orthogonal-splitting` 有限维子空间的正交分解 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `thm.spectral-theorem` 谱定理（实对称）

当 $v\ne0$ 时，$v/\|v\|$ 在单位球面上，故 $f(v)=\|v\|^2 f(v/\|v\|)\le\lambda\|v\|^2$。当 $v=0$ 时此式仍成立。代入 $v=v_0+tw$，利用自伴性展开并消去常数项，得 $2t\langle Tv_0-\lambda v_0,w\rangle\le t^2(\lambda\|w\|^2-f(w))$。当 $t>0$ 时除以 $t$ 并令 $t\to0^+$，得 $\langle Tv_0-\lambda v_0,w\rangle\le0$。将 $w$ 换成 $-w$ 又得反向不等式，故内积对任意 $w$ 为零。取 $w=Tv_0-\lambda v_0$ 得 $Tv_0 = \lambda v_0$。

> 续见 proofs/imp.spectral-theorem.3.md
