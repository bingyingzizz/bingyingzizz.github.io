# 将局部平凡化拉回并比较复合的坐标
`imp.pullback-bundle-smooth` · 推出 · strong 边 · 根 `../`

`def.pullback-bundle` 拉回丛 + `def.smooth-map` 光滑映射 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.pullback-bundle-smooth` 拉回丛的光滑结构与复合

对于复合，$h^*(f^*E)$ 中元素 $(y,(h(y),e))$ 对应于 $(f\circ h)^*E$ 中 $(y,e)$；该对应与其逆在诱导局部平凡化下都写成 $(y,v)\mapsto(y,v)$，故是光滑丛同构。恒等映射情形由 $(p,e)\mapsto e$ 及其逆同理。
