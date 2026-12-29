# 从二次对偶中分离有限维子空间，再同时逼近有限个坐标
`imp.james-attainment-reflexive` · 推出 · strong 边 · 根 `../`

`thm.hahn-banach` Hahn–Banach 定理 + `thm.goldstine` Goldstine 定理 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.vsbasis` 基扩充定理 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `def.dependent-choice` 依赖选择原理 + `def.weak-star-topology` 弱*拓扑 + `def.reflexive-space` 自反空间 + `def.dual-banach` 连续对偶空间 → `lem.james-separation` 非自反空间中的三角分离列

由 `prop.bidouble-isometry`，$J:X\to X^{**}$ 等距。因 $X$ 完备，等距像 $JX$ 是完备子空间，故在双对偶中闭。将一个不属于 $JX$ 的向量归一化，取 $\xi\in B_{X^{**}}\setminus JX$ 及 $0<2c<d(\xi,JX)$。我们递归构造 $f_n\in B_{X^*}$、$x_n\in B_X$ 满足

$$f_n(x_j)=0\quad(j<n),\qquad \operatorname{Re}f_j(x_n)>c\quad(j\le n).$$

> 续见 proofs/imp.james-attainment-reflexive.2.md
