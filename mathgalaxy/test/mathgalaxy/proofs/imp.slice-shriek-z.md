# 以切片终对象表示截面，再用米田引理
`imp.slice-shriek-z` · 推出 · strong 边 · 根 `../`

`thm.giraud` Giraud 定理 + `prop.abelian-slice-adjunction` 切片上的正合左伴随 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.slice-topos` 切片拓扑斯 + `def.slice-category` 切片范畴 + `lem.yoneda` 米田引理 → `prop.slice-shriek-z` 切片左伴随作用于常整数群层

由 `thm.giraud` 取 $\mathcal T$ 的小景表示，再由切片拓扑斯的景表示，可在基底和切片上分别应用自由阿贝尔层的伴随。在切片中，终对象 $1_X$ 在每个景对象上只有一个截面，所以逐对象自由化得到常整数群预层，再作阿贝尔层化便是常整数群层 $\mathbb Z$。对任意阿贝尔层 $M$，有自然双射
$$\operatorname{Hom}_{\mathbf{Ab}(\mathcal T)}(j_{X!}\mathbb Z,M)\cong\operatorname{Hom}_{\mathbf{Ab}(\mathcal T/X)}(\mathbb Z,j_X^{-1}M)\cong\operatorname{Hom}_{\mathcal T/X}(1_X,j_X^{-1}M).$$
其中 $1_X$ 是 $X$ 上的恒等箭头，而 $j_X^{-1}M$ 的底对象为 

> 续见 proofs/imp.slice-shriek-z.2.md
