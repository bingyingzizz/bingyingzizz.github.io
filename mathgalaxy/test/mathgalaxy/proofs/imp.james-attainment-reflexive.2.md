# 从二次对偶中分离有限维子空间，再同时逼近有限个坐标
`imp.james-attainment-reflexive` · 推出 · strong 边 · 根 `../`

`thm.hahn-banach` Hahn–Banach 定理 + `thm.goldstine` Goldstine 定理 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.vsbasis` 基扩充定理 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `def.dependent-choice` 依赖选择原理 + `def.weak-star-topology` 弱*拓扑 + `def.reflexive-space` 自反空间 + `def.dual-banach` 连续对偶空间 → `lem.james-separation` 非自反空间中的三角分离列

已选定前 $n-1$ 对时，令 $Y=\{f\in X^*:f(x_j)=0,\ j<n\}$。由 `thm.hahn-banach` 的保范延拓结论，将 $\xi|_Y$ 保范延拓为 $L\in X^{**}$。因 $\xi-L$ 在 $Y$ 上为零，它经有限坐标映射 $f\mapsto(f(x_j))_{j<n}$ 分解，得到像空间上的线性泛函。把像空间的一组基扩充为整个坐标空间的基，在补入的基向量上取零即可延拓。按对偶基展开，$\xi-L$ 是这

> 续见 proofs/imp.james-attainment-reflexive.3.md
