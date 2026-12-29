# 固定乘法的一个变量，再用逆元给出逆映射
`imp.topological-group-translations` · 推出 · strong 边 · 根 `../`

`def.topological-group` 拓扑群 + `def.group` 群 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.continuous-composition` 连续映射的复合 + `def.homeomorphism` 同胚 + `def.neighborhood-basis` 邻域与邻域基 → `prop.topological-group-translations` 拓扑群的平移是同胚

**连续性。** 考虑映射 $G\to G\times G$，$x\mapsto(g,x)$。它的两个坐标分别是常值映射和恒等映射，都连续，故由 `prop.product-continuity`，它连续。$L_g$ 是它与乘法 $G\times G\to G$ 的复合，由 `prop.continuous-composition`，$L_g$ 连续。对 $x\mapsto(x,g)$ 作同样论证，得 $R_g$ 连续。

**逆映射。** 由结合律，$L_{g^{-1}}(L_g(x))=g^{-1}(gx)=x$，$L_g(L_{g^{-1}}(x))=g(g^{-1}x)=x$。同理 $R_{g^{-1}}$ 是 $R_g$ 的逆映射。把连续性用于 $g^{-1}$，知这些逆映射也连续，所以 $L_g$ 和 $R_g$ 都是同胚。

> 续见 proofs/imp.topological-group-translations.2.md
