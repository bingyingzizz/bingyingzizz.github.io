# 以切片终对象表示截面，再用米田引理
`imp.slice-shriek-z` · 推出 · strong 边 · 根 `../`

`thm.giraud` Giraud 定理 + `prop.abelian-slice-adjunction` 切片上的正合左伴随 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.slice-topos` 切片拓扑斯 + `def.slice-category` 切片范畴 + `lem.yoneda` 米田引理 → `prop.slice-shriek-z` 切片左伴随作用于常整数群层

$X\times M\to X$。故末项由第二分量自然识别为 $\operatorname{Hom}_{\mathcal T}(X,M)$，也就是 $\operatorname{Hom}_{\mathbf{Ab}(\mathcal T)}(\mathbb Z[X],M)$。由 `lem.yoneda` 得到所求典范同构。
