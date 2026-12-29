# 由两张欧氏图卡构造可数基
`imp.sphere-manifold` · 推出 · strong 边 · 根 `../`

`prop.sphere-atlas` 球面的球极图册 + `def.topological-manifold` 拓扑流形 + `prop.maximal-atlas` 极大图册 + `def.smooth-manifold` 光滑流形 + `thm.regular-level-set` 正则水平集定理 → `prop.sphere-manifold` 单位球面的流形结构

**与标准水平集结构相同。** 令 $F(x)=\|x\|^2$，则 $\mathrm dF_x(v)=2\langle x,v\rangle$。在 $F^{-1}(1)$ 上取 $v=x$，可知此微分满射；`thm.regular-level-set` 给出标准的 $n$ 维光滑结构。每个非零坐标 $x_j$ 所在的正、负半球都有水平集图卡：删去第 $j$ 个坐标得 $u$，逆图在第 $j$ 个坐标添入 $\pm\sqrt{1-\|u\|^2}$（符号固定、$\|u\|<1$）。在两类图卡的每个重叠域中，水平集图坐标复合球极投影的逆，是对其光滑有理逆式取环境坐标投影；反向是水平集光滑逆图复合球极投影的有理式，分母在其图域内不为零。因此两类图卡的转移映射双向光滑，依 `prop.maximal-atlas` 的相容判据，二

> 续见 proofs/imp.sphere-manifold.3.md
