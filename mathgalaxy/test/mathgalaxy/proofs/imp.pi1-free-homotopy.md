# 在参数方块中比较两条边路
`imp.pi1-free-homotopy` · 推出 · strong 边 · 根 `../`

`prop.pi1-basepoint` 基点变换 + `prop.induced-homomorphism` 诱导同态 + `lem.path-product` 道路拼接的算律 + `def.path-concatenation` 道路拼接 + `def.path-homotopy` 道路同伦 + `def.homotopy-maps` 映射同伦 + `prop.relative-homotopy-equivalence` 相对同伦是等价关系 + `def.deformation-retraction` 形变收缩 + `def.path-connected` 道路连通 + `def.simply-connected` 单连通 → `prop.pi1-free-homotopy` 基本群的同伦不变性

**方块论证。** 设 $\alpha$ 是 $X$ 中以 $x_0$ 为基点的闭道路。令 $K:[0,1]^2\to Y$，$K(t,s)=H(\alpha(t),s)$。它的底边是 $f\circ\alpha$，顶边是 $g\circ\alpha$，左右两条侧边都是 $\gamma$。在参数方块中，先走底边再走右边，与先走左边再走顶边，是从 $(0,0)$ 到 $(1,1)$ 的两条道路。方块是凸集，两条道路间的直线插值始终在方块内，并固定两个端点。把这段道路同伦与 $K$ 复合，得


> 续见 proofs/imp.pi1-free-homotopy.2.md
